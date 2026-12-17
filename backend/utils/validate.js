const mongoose = require('mongoose');
const ApiError = require('./ApiError');

// Returns the trimmed value, or throws a 400 error.
// Checking the type also blocks objects such as { "$ne": null }.
function text(value, field, { min = 1, max = 200, optional = false } = {}) {
  if (value === undefined || value === null || value === '') {
    if (optional) return '';
    throw new ApiError(400, `${field} is required`);
  }
  if (typeof value !== 'string') throw new ApiError(400, `${field} must be text`);
  const trimmed = value.trim();
  if (trimmed === '' && optional) return '';
  if (trimmed.length < min) throw new ApiError(400, `${field} must be at least ${min} characters`);
  if (trimmed.length > max) throw new ApiError(400, `${field} must be at most ${max} characters`);
  return trimmed;
}

function oneOf(value, field, allowed) {
  if (!allowed.includes(value)) {
    throw new ApiError(400, `${field} must be one of: ${allowed.join(', ')}`);
  }
  return value;
}

function email(value) {
  const result = text(value, 'Email', { max: 120 }).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(result)) throw new ApiError(400, 'Enter a valid email address');
  return result;
}

function password(value) {
  if (typeof value !== 'string' || value.length < 8) {
    throw new ApiError(400, 'Password must be at least 8 characters');
  }
  // bcrypt only uses the first 72 bytes
  if (Buffer.byteLength(value) > 72) throw new ApiError(400, 'Password is too long');
  return value;
}

function objectId(value, field = 'ID') {
  if (typeof value !== 'string' || !mongoose.isValidObjectId(value)) {
    throw new ApiError(400, `Invalid ${field}`);
  }
  return value;
}

module.exports = { text, oneOf, email, password, objectId };
