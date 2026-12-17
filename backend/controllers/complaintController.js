const Complaint = require('../models/Complaint');
const Comment = require('../models/Comment');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const validate = require('../utils/validate');
const { CATEGORIES, PRIORITIES, STATUSES, CLOSED_STATUSES } = require('../utils/constants');
const { listComplaints } = require('../utils/complaintQueries');
const { findAccessibleComplaint } = require('../utils/complaintAccess');

const withPeople = (complaint) =>
  complaint.populate([
    { path: 'submittedBy', select: 'name email studentId department hostel' },
    { path: 'assignedTo', select: 'name email department' },
  ]);

async function createComplaint(req, res) {
  const { title, description, category, priority } = req.body;
  const complaint = await Complaint.create({
    title: validate.text(title, 'Title', { min: 5, max: 120 }),
    description: validate.text(description, 'Description', { min: 10, max: 2000 }),
    category: validate.oneOf(category, 'Category', CATEGORIES),
    priority: validate.oneOf(priority || 'Medium', 'Priority', PRIORITIES),
    submittedBy: req.user._id,
  });
  res.status(201).json({ success: true, message: 'Complaint submitted', data: complaint });
}

async function getMyComplaints(req, res) {
  const result = await listComplaints(req.query, { submittedBy: req.user._id });
  res.json({ success: true, ...result });
}

// Admin sees everything, staff see only what is assigned to them
async function getComplaints(req, res) {
  const scope = req.user.role === 'STAFF' ? { assignedTo: req.user._id } : {};
  const result = await listComplaints(req.query, scope);
  res.json({ success: true, ...result });
}

async function getComplaint(req, res) {
  const complaint = await findAccessibleComplaint(req.params.id, req.user);
  res.json({ success: true, data: await withPeople(complaint) });
}

async function updateStatus(req, res) {
  const complaint = await findAccessibleComplaint(req.params.id, req.user);
  const status = validate.oneOf(req.body.status, 'Status', STATUSES);
  const notes = validate.text(req.body.resolutionNotes, 'Resolution notes', { optional: true, max: 2000 });

  if (req.user.role === 'STAFF') {
    if (complaint.status === 'Rejected') throw new ApiError(403, 'Rejected complaints can only be reopened by an admin');
    if (!['In Progress', 'Resolved'].includes(status)) {
      throw new ApiError(403, 'Staff can only set In Progress or Resolved');
    }
  }

  const wasClosed = CLOSED_STATUSES.includes(complaint.status);
  const isClosed = CLOSED_STATUSES.includes(status);

  // Closing a complaint needs an explanation
  if (isClosed && !notes && (status !== complaint.status || !complaint.resolutionNotes)) {
    throw new ApiError(400, `Resolution notes are required to mark a complaint as ${status}`);
  }

  if (notes) complaint.resolutionNotes = notes;
  else if (wasClosed && !isClosed) complaint.resolutionNotes = '';

  if (status !== 'Resolved') complaint.resolvedAt = null;
  else if (complaint.status !== 'Resolved') complaint.resolvedAt = new Date();

  complaint.status = status;
  await complaint.save();
  res.json({ success: true, message: 'Complaint updated', data: await withPeople(complaint) });
}

// Send { "staffId": null } to remove the assignment
async function assignComplaint(req, res) {
  const complaint = await findAccessibleComplaint(req.params.id, req.user);
  if (CLOSED_STATUSES.includes(complaint.status)) {
    throw new ApiError(400, 'Reopen this complaint before changing its assignment');
  }

  const { staffId } = req.body;
  if (staffId === null || staffId === '') {
    complaint.assignedTo = null;
  } else {
    const staff = await User.findOne({ _id: validate.objectId(staffId, 'staff ID'), role: 'STAFF' });
    if (!staff) throw new ApiError(404, 'Staff member not found');
    complaint.assignedTo = staff._id;
  }

  await complaint.save();
  res.json({ success: true, message: 'Assignment updated', data: await withPeople(complaint) });
}

async function deleteComplaint(req, res) {
  const complaint = await findAccessibleComplaint(req.params.id, req.user);
  await Comment.deleteMany({ complaint: complaint._id });
  await complaint.deleteOne();
  res.json({ success: true, message: 'Complaint deleted' });
}

module.exports = {
  createComplaint,
  getMyComplaints,
  getComplaints,
  getComplaint,
  updateStatus,
  assignComplaint,
  deleteComplaint,
};
