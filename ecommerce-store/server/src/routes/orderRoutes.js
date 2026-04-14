import express from 'express'
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js'
import {
  createOrder,
  getOrderHistory,
  getOrderById,
  cancelOrder,
  processPayment,
  getAllOrders,
  updateOrder,
} from '../controllers/orderController.js'

const router = express.Router()

/**
 * Order Routes
 * Handles order creation, tracking, and admin operations
 */

// Customer routes (protected)
router.post('/', authMiddleware, createOrder)
router.get('/me/history', authMiddleware, getOrderHistory)
router.get('/:id', authMiddleware, getOrderById)
router.post('/:id/cancel', authMiddleware, cancelOrder)
router.post('/:id/payment', authMiddleware, processPayment)

// Admin routes
router.get('/', authMiddleware, adminMiddleware, getAllOrders)
router.put('/:id', authMiddleware, adminMiddleware, updateOrder)

export default router
