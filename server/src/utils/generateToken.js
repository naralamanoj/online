const jwt = require('jsonwebtoken');
const env = require('../config/env');

/**
 * Generate Access Token (JWT)
 */
const generateAccessToken = (user) => {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      role: user.role,
    },
    env.JWT_ACCESS_SECRET,
    {
      expiresIn: env.JWT_ACCESS_EXPIRY,
    }
  );
};

/**
 * Generate Refresh Token (JWT)
 */
const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      _id: user._id,
    },
    env.JWT_REFRESH_SECRET,
    {
      expiresIn: env.JWT_REFRESH_EXPIRY,
    }
  );
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
};
