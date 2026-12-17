// mergeParams gives access to :id from the parent route
const router = require('express').Router({ mergeParams: true });
const { getComments, addComment } = require('../controllers/commentController');

router.route('/').get(getComments).post(addComment);

module.exports = router;
