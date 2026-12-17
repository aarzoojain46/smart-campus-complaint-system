const router = require('express').Router();
const a = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect, authorize('ADMIN'));

router.get('/dashboard', a.getDashboard);
router.get('/users', a.getUsers);
router.get('/complaints', a.getAllComplaints);
router.post('/staff', a.createStaff);
router.delete('/staff/:id', a.deleteStaff);

module.exports = router;
