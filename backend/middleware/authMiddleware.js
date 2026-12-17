const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');

// Requires a valid "Authorization: Bearer <token>" header
async function protect(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) throw new ApiError(401, 'Please log in to continue');

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    throw new ApiError(401, 'Your session is invalid or has expired. Please log in again');
  }

  // Read the user from the database so deleted accounts lose access
  const user = await User.findById(payload.id);
  if (!user) throw new ApiError(401, 'This account no longer exists');

  req.user = user;
  next();
}

module.exports = { protect };
