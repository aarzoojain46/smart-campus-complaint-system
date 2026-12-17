const Complaint = require('../models/Complaint');
const User = require('../models/User');
const { CATEGORIES, PRIORITIES, STATUSES } = require('./constants');
const { oneOf, text } = require('./validate');
const { getPagination, paginationInfo, escapeRegex } = require('./pagination');

const SORTS = {
  newest: { createdAt: -1 },
  oldest: { createdAt: 1 },
  updated: { updatedAt: -1 },
};

// Filtering, searching, sorting and pagination shared by every complaint list.
// `scope` limits what the current user may see and cannot be changed by the query.
async function listComplaints(query, scope = {}) {
  const filter = { ...scope };
  if (query.status) filter.status = oneOf(query.status, 'status', STATUSES);
  if (query.category) filter.category = oneOf(query.category, 'category', CATEGORIES);
  if (query.priority) filter.priority = oneOf(query.priority, 'priority', PRIORITIES);

  const search = text(query.search, 'search', { optional: true, max: 100 });
  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    const students = await User.find({ role: 'STUDENT', name: pattern }).distinct('_id');
    filter.$or = [{ title: pattern }, { complaintId: pattern }, { submittedBy: { $in: students } }];
  }

  const sort = SORTS[oneOf(query.sort || 'newest', 'sort', Object.keys(SORTS))];
  const { page, limit, skip } = getPagination(query);

  const [data, total] = await Promise.all([
    Complaint.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .populate('submittedBy', 'name email studentId')
      .populate('assignedTo', 'name department'),
    Complaint.countDocuments(filter),
  ]);

  return { data, pagination: paginationInfo(total, page, limit) };
}

async function getStats(scope = {}) {
  const [byStatus, byCategory, recent] = await Promise.all([
    Complaint.aggregate([{ $match: scope }, { $group: { _id: '$status', count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $match: scope }, { $group: { _id: '$category', count: { $sum: 1 } } }]),
    Complaint.find(scope)
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('submittedBy', 'name')
      .populate('assignedTo', 'name'),
  ]);

  const countOf = (rows, key) => rows.find((row) => row._id === key)?.count || 0;

  return {
    total: byStatus.reduce((sum, row) => sum + row.count, 0),
    pending: countOf(byStatus, 'Pending'),
    inProgress: countOf(byStatus, 'In Progress'),
    resolved: countOf(byStatus, 'Resolved'),
    rejected: countOf(byStatus, 'Rejected'),
    byCategory: CATEGORIES.map((name) => ({ name, count: countOf(byCategory, name) })),
    recent,
  };
}

module.exports = { listComplaints, getStats };
