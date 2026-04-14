import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { registerUser, loginUser, getCurrentUser, logout } from '../controllers/authController.js'

const router = express.Router()

/**
 * Authentication Routes
 * Handles user registration, login, and auth-related operations
 */

// Public routes
router.post('/register', registerUser)
router.post('/login', loginUser)

// Protected routes
router.get('/me', authMiddleware, getCurrentUser)
router.post('/logout', authMiddleware, logout)

export default router
