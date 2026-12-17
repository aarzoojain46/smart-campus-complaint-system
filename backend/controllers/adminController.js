const User = require('../models/User');
const Complaint = require('../models/Complaint');
const ApiError = require('../utils/ApiError');
const validate = require('../utils/validate');
const { ROLES } = require('../utils/constants');
const { getStats, listComplaints } = require('../utils/complaintQueries');
const { getPagination, paginationInfo, escapeRegex } = require('../utils/pagination');

async function getDashboard(req, res) {
  const [stats, totalStudents, totalStaff] = await Promise.all([
    getStats(),
    User.countDocuments({ role: 'STUDENT' }),
    User.countDocuments({ role: 'STAFF' }),
  ]);
  res.json({ success: true, data: { ...stats, totalStudents, totalStaff } });
}

async function getUsers(req, res) {
  const filter = {};
  if (req.query.role) filter.role = validate.oneOf(req.query.role, 'role', ROLES);
  const search = validate.text(req.query.search, 'search', { optional: true, max: 100 });
  if (search) {
    const pattern = new RegExp(escapeRegex(search), 'i');
    filter.$or = [{ name: pattern }, { email: pattern }, { studentId: pattern }];
  }

  const { page, limit, skip } = getPagination(req.query);
  const [data, total] = await Promise.all([
    User.find(filter).sort({ name: 1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);
  res.json({ success: true, data, pagination: paginationInfo(total, page, limit) });
}

async function createStaff(req, res) {
  const { name, email, password, department } = req.body;
  const staff = await User.create({
    name: validate.text(name, 'Name', { min: 2, max: 80 }),
    email: validate.email(email),
    password: validate.password(password),
    department: validate.text(department, 'Department', { optional: true, max: 80 }),
    role: 'STAFF',
  });
  res.status(201).json({ success: true, message: 'Staff account created', data: staff });
}

async function deleteStaff(req, res) {
  const staff = await User.findOne({ _id: validate.objectId(req.params.id, 'staff ID'), role: 'STAFF' });
  if (!staff) throw new ApiError(404, 'Staff member not found');
  // Keep complaint history intact
  if (await Complaint.exists({ assignedTo: staff._id })) {
    throw new ApiError(409, 'This staff member has assigned complaints. Reassign them first');
  }
  await staff.deleteOne();
  res.json({ success: true, message: 'Staff account deleted' });
}

async function getAllComplaints(req, res) {
  res.json({ success: true, ...(await listComplaints(req.query)) });
}

module.exports = { getDashboard, getUsers, createStaff, deleteStaff, getAllComplaints };
