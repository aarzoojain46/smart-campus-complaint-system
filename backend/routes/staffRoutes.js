const router = require('express').Router();
const s = require('../controllers/staffController');
const { updateStatus } = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect, authorize('STAFF'));

router.get('/dashboard', s.getDashboard);
router.get('/assigned-complaints', s.getAssignedComplaints);
router.patch('/complaints/:id/status', updateStatus);

module.exports = router;
