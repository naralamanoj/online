/**
 * Wrapper to catch asynchronous errors in Express route handlers
 * and pass them to the global error middleware.
 */
const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

module.exports = asyncHandler;
