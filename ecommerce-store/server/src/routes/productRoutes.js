import express from 'express'
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js'
import { uploadSingleFile } from '../middleware/uploadMiddleware.js'
import {
  getAllProducts,
  getFeaturedProducts,
  getProductById,
  getProductBySlug,
  searchProducts,
  getProductsByCategory,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js'

const router = express.Router()

/**
 * Product Routes
 * Handles product listing, search, and admin operations
 */

// Public routes
router.get('/', getAllProducts)
router.get('/featured', getFeaturedProducts)
router.get('/search', searchProducts)
router.get('/category/:category', getProductsByCategory)
router.get('/id/:id', getProductById)
router.get('/:slug', getProductBySlug)

// Admin routes
router.post('/', authMiddleware, adminMiddleware, uploadSingleFile, createProduct)
router.put('/:id', authMiddleware, adminMiddleware, uploadSingleFile, updateProduct)
router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct)

export default router
