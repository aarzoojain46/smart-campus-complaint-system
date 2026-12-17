const Complaint = require('../models/Complaint');
const ApiError = require('./ApiError');
const { objectId } = require('./validate');

// Loads a complaint only if this user is allowed to see it
async function findAccessibleComplaint(id, user) {
  const complaint = await Complaint.findById(objectId(id, 'complaint ID'));
  if (!complaint) throw new ApiError(404, 'Complaint not found');

  const userId = String(user._id);
  const allowed =
    user.role === 'ADMIN' ||
    (user.role === 'STUDENT' && String(complaint.submittedBy) === userId) ||
    (user.role === 'STAFF' && String(complaint.assignedTo) === userId);

  if (!allowed) throw new ApiError(403, 'You do not have access to this complaint');
  return complaint;
}

module.exports = { findAccessibleComplaint };
