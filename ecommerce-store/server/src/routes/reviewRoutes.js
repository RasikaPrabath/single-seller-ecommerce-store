import express from 'express'
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js'

const router = express.Router()

/**
 * Review Routes
 * Handles product reviews and ratings
 */

// Public routes - get reviews
router.get('/', (req, res) => {
  res.json({ message: 'Get reviews - implement in controller' })
})

router.get('/:productId', (req, res) => {
  res.json({ message: 'Get product reviews - implement in controller' })
})

// Customer routes - create/update own review
router.post('/', authMiddleware, (req, res) => {
  res.json({ message: 'Create review - implement in controller' })
})

router.put('/:id', authMiddleware, (req, res) => {
  res.json({ message: 'Update review - implement in controller' })
})

router.delete('/:id', authMiddleware, (req, res) => {
  res.json({ message: 'Delete review - implement in controller' })
})

// Admin routes - manage reviews
router.get('/:id/approve', authMiddleware, adminMiddleware, (req, res) => {
  res.json({ message: 'Approve review - implement in controller' })
})

router.delete('/:id/admin', authMiddleware, adminMiddleware, (req, res) => {
  res.json({ message: 'Admin delete review - implement in controller' })
})

export default router
