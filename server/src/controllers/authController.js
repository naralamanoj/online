const authService = require('../services/authService');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');
const env = require('../config/env');

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'strict',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days matching refresh token
};

/**
 * Register a user
 */
const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body);
  
  // Set refresh token in httpOnly cookie
  res.cookie('refreshToken', result.refreshToken, cookieOptions);

  return res.status(201).json(
    new ApiResponse(201, { user: result.user, accessToken: result.accessToken }, 'User registered successfully')
  );
});

/**
 * Login a user
 */
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.loginUser(email, password);

  // Set refresh token in httpOnly cookie
  res.cookie('refreshToken', result.refreshToken, cookieOptions);

  return res.status(200).json(
    new ApiResponse(200, { user: result.user, accessToken: result.accessToken }, 'User logged in successfully')
  );
});

/**
 * Refresh access token
 */
const refresh = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken || req.body.refreshToken;
  const result = await authService.refreshAccessToken(refreshToken);

  // Set rotated refresh token in cookie
  res.cookie('refreshToken', result.refreshToken, cookieOptions);

  return res.status(200).json(
    new ApiResponse(200, { accessToken: result.accessToken }, 'Access token refreshed successfully')
  );
});

/**
 * Logout user
 */
const logout = asyncHandler(async (req, res) => {
  if (req.user) {
    await authService.logoutUser(req.user._id);
  }
  
  res.clearCookie('refreshToken', cookieOptions);
  return res.status(200).json(
    new ApiResponse(200, null, 'User logged out successfully')
  );
});

/**
 * Get current user profile
 */
const getProfile = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, { user: req.user }, 'User profile retrieved successfully')
  );
});

module.exports = {
  register,
  login,
  refresh,
  logout,
  getProfile
};
