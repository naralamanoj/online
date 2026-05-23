const env = require('../config/env');

/**
 * Express Global Error Handling Middleware
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message || 'Internal Server Error';
  error.statusCode = err.statusCode || 500;

  // Log to console in development
  if (env.NODE_ENV === 'development') {
    console.error(err);
  }

  // Handle Mongoose Bad ObjectId (Cast Error)
  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    error = { statusCode: 404, message };
  }

  // Handle Mongoose Duplicate Key (11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `Duplicate field value entered: '${err.keyValue[field]}' for field '${field}'. Please use another value.`;
    error = { statusCode: 400, message };
  }

  // Handle Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    error = { statusCode: 400, message };
  }

  // Handle JWT Malformed / Signature Invalid
  if (err.name === 'JsonWebTokenError') {
    const message = 'Not authorized, token is invalid';
    error = { statusCode: 401, message };
  }

  // Handle JWT Expired
  if (err.name === 'TokenExpiredError') {
    const message = 'Not authorized, token has expired';
    error = { statusCode: 401, message };
  }

  return res.status(error.statusCode).json({
    success: false,
    statusCode: error.statusCode,
    message: error.message,
    errors: err.errors || [],
    stack: env.NODE_ENV === 'development' ? err.stack : undefined
  });
};

module.exports = errorHandler;
