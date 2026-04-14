import express from 'express'
import { authMiddleware } from '../middleware/authMiddleware.js'
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from '../controllers/cartController.js'

const router = express.Router()

/**
 * Cart Routes
 * Handles shopping cart operations
 */

// All routes are protected
router.use(authMiddleware)

// Get cart
router.get('/', getCart)

// Add to cart
router.post('/add', addToCart)

// Remove specific item from cart (must be before DELETE '/' to avoid conflicts)
router.delete('/:productId', removeFromCart)

// Update cart item
router.put('/:productId', updateCartItem)

// Clear entire cart (must be last DELETE route)
router.delete('/', clearCart)

export default router
