const { getStats, listComplaints } = require('../utils/complaintQueries');

async function getDashboard(req, res) {
  res.json({ success: true, data: await getStats({ assignedTo: req.user._id }) });
}

async function getAssignedComplaints(req, res) {
  res.json({ success: true, ...(await listComplaints(req.query, { assignedTo: req.user._id })) });
}

module.exports = { getDashboard, getAssignedComplaints };
