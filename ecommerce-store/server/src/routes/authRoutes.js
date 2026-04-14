import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  getCurrentUser,
  logout,
  logoutAll,
} from '../controllers/authController.js'

const router = express.Router()

/**
 * Authentication Routes
 * Public and protected endpoints for user authentication
 */

// Public routes
router.post('/register', registerUser)
router.post('/login', loginUser)
router.post('/refresh', refreshAccessToken)

// Protected routes (require valid access token)
router.get('/me', authMiddleware, getCurrentUser)
router.post('/logout', authMiddleware, logout)
router.post('/logout-all', authMiddleware, logoutAll)

export default router
