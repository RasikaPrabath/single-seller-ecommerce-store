import jwt from 'jsonwebtoken'
import ApiError from '../utils/ApiError.js'
import asyncHandler from '../utils/asyncHandler.js'

/**
 * Authentication Middleware
 * Verifies JWT access token and protects routes
 * Token should be sent in Authorization header as: Bearer <token>
 */
export const authMiddleware = asyncHandler(async (req, res, next) => {
  // Get token from Authorization header
  const authHeader = req.headers.authorization
  const token = authHeader?.split(' ')[1]

  if (!token) {
    throw new ApiError(401, 'Access token required. Please login first.')
  }

  try {
    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your-secret-key'
    )

    // Ensure it's an access token
    if (decoded.type !== 'access') {
      throw new ApiError(401, 'Invalid token type')
    }

    // Attach user to request
    req.user = decoded
    next()
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new ApiError(401, 'Access token expired. Please refresh your token.')
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new ApiError(401, 'Invalid access token')
    }
    throw error
  }
})

/**
 * Admin Middleware
 * Checks if user has admin role
 * Use after authMiddleware
 */
export const adminMiddleware = asyncHandler(async (req, res, next) => {
  if (req.user?.role !== 'admin') {
    throw new ApiError(403, 'Admin access required')
  }
  next()
})

/**
 * Optional Auth Middleware
 * Attaches user to request if token exists, but doesn't require it
 * Allows anonymous access while providing user context if available
 */
export const optionalAuthMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization
  const token = authHeader?.split(' ')[1]

  if (token) {
    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'your-secret-key'
      )

      // Only attach if it's an access token
      if (decoded.type === 'access') {
        req.user = decoded
      }
    } catch (error) {
      // Token invalid or expired, continue without user
    }
  }

  next()
}
