const httpStatus = require('http-status');

// 404 handler
function notFound(req, res, next) {
  res.status(httpStatus.NOT_FOUND).json({
    success: false,
    message: 'Route not found'
  });
}

// Central error handler
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.status || err.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
  const message = err.message || 'Something went wrong';
  if (process.env.NODE_ENV !== 'test') {
    console.error('[Error]', err);
  }
  res.status(status).json({ success: false, message });
}

module.exports = { notFound, errorHandler };
