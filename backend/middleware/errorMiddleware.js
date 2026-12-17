function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Every error ends up here, so responses always have the same shape
function errorHandler(error, req, res, next) {
  let status = error.status || 500;
  let message = error.message;

  if (error.type === 'entity.parse.failed') message = 'Request body is not valid JSON';
  if (error.name === 'ValidationError' || error.name === 'CastError') status = 400;
  if (error.code === 11000) {
    status = 409;
    message = error.keyPattern?.email ? 'An account with this email already exists' : 'Duplicate record';
  }

  if (status >= 500) {
    console.error(error);
    message = 'Something went wrong on the server';
  }

  res.status(status).json({ success: false, message });
}

module.exports = { notFound, errorHandler };
