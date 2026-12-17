const mongoose = require('mongoose');
const generateComplaintId = require('../utils/generateComplaintId');
const { CATEGORIES, PRIORITIES, STATUSES } = require('../utils/constants');

const complaintSchema = new mongoose.Schema(
  {
    complaintId: { type: String, unique: true, default: generateComplaintId },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    category: { type: String, required: true, enum: CATEGORIES },
    priority: { type: String, enum: PRIORITIES, default: 'Medium' },
    status: { type: String, enum: STATUSES, default: 'Pending' },
    submittedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    resolutionNotes: { type: String, default: '', maxlength: 2000 },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// Indexes for the most common searches
complaintSchema.index({ submittedBy: 1, createdAt: -1 });
complaintSchema.index({ assignedTo: 1, status: 1 });
complaintSchema.index({ status: 1, category: 1, priority: 1 });
complaintSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Complaint', complaintSchema);
