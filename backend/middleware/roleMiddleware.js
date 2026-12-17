const ApiError = require('../utils/ApiError');

// Usage: authorize('ADMIN', 'STAFF')
const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    throw new ApiError(403, 'You do not have permission to perform this action');
  }
  next();
};

module.exports = { authorize };
