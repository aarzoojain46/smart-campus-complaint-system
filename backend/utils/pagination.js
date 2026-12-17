const ApiError = require('./ApiError');

function getPagination(query) {
  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 10);
  if (!Number.isInteger(page) || page < 1) throw new ApiError(400, 'page must be a positive number');
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new ApiError(400, 'limit must be between 1 and 100');
  }
  return { page, limit, skip: (page - 1) * limit };
}

function paginationInfo(total, page, limit) {
  return { total, page, limit, pages: Math.max(1, Math.ceil(total / limit)) };
}

// Makes user input safe to use inside a regular expression
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

module.exports = { getPagination, paginationInfo, escapeRegex };
