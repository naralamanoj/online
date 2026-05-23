const morgan = require('morgan');
const env = require('../config/env');

/**
 * Configure Morgan Logger Middleware based on environment
 */
const loggerMiddleware = () => {
  if (env.NODE_ENV === 'development') {
    return morgan('dev'); // Colorized development format
  } else {
    // Standard combined format for production to capture IPs and user agents
    return morgan(':remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"');
  }
};

module.exports = loggerMiddleware;
