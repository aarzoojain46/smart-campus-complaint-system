const router = require('express').Router();
const c = require('../controllers/complaintController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const commentRoutes = require('./commentRoutes');

router.use(protect);

router.post('/', authorize('STUDENT'), c.createComplaint);
router.get('/', authorize('ADMIN', 'STAFF'), c.getComplaints);
// "/my" must be defined before "/:id"
router.get('/my', authorize('STUDENT'), c.getMyComplaints);
router.get('/:id', c.getComplaint);
router.patch('/:id/status', authorize('ADMIN', 'STAFF'), c.updateStatus);
router.patch('/:id/assign', authorize('ADMIN'), c.assignComplaint);
router.delete('/:id', authorize('ADMIN'), c.deleteComplaint);
router.use('/:id/comments', commentRoutes);

module.exports = router;
