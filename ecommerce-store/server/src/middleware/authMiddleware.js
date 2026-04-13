import jwt from 'jsonwebtoken'
import ApiError from '../utils/ApiError.js'
import asyncHandler from '../utils/asyncHandler.js'

/**
 * Authentication Middleware
 * Verifies JWT token and protects routes
 */
export const authMiddleware = asyncHandler(async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    throw new ApiError(401, 'No token provided')
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    throw new ApiError(401, 'Invalid token')
  }
})

/**
 * Admin Middleware
 * Checks if user has admin role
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
 */
export const optionalAuthMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = decoded
    } catch (error) {
      // Token invalid, continue without user
    }
  }
  next()
}
