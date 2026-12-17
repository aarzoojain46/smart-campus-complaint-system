const Comment = require('../models/Comment');
const validate = require('../utils/validate');
const { findAccessibleComplaint } = require('../utils/complaintAccess');

async function getComments(req, res) {
  const complaint = await findAccessibleComplaint(req.params.id, req.user);
  const comments = await Comment.find({ complaint: complaint._id })
    .sort({ createdAt: 1 })
    .populate('user', 'name role');
  res.json({ success: true, data: comments });
}

async function addComment(req, res) {
  const complaint = await findAccessibleComplaint(req.params.id, req.user);
  const comment = await Comment.create({
    complaint: complaint._id,
    user: req.user._id,
    message: validate.text(req.body.message, 'Message', { max: 1000 }),
  });
  await comment.populate('user', 'name role');
  res.status(201).json({ success: true, message: 'Comment added', data: comment });
}

module.exports = { getComments, addComment };
