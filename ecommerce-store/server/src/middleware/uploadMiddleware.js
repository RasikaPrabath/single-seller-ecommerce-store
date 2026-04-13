import multer from 'multer'
import path from 'path'

/**
 * Multer Upload Middleware
 * Handles file uploads (images, documents, etc.)
 */

// Storage configuration
const storage = multer.memoryStorage() // Store in memory for Cloudinary upload

// File filter
const fileFilter = (req, file, cb) => {
  // Allowed file types
  const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.'))
  }
}

// Single file upload
export const uploadSingleFile = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
}).single('file')

// Multiple files upload
export const uploadMultipleFiles = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per file
}).array('files', 10) // Max 10 files

// CSV/Document upload
export const uploadDocument = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
}).single('document')
