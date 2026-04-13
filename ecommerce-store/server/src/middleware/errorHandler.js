import ApiError from '../utils/ApiError.js'
import ApiResponse from '../utils/ApiResponse.js'

/**
 * Global Error Handler Middleware
 * Catches and formats all errors in the application
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err)

  // Default error
  let error = err

  // Handle Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ')
    error = new ApiError(400, message)
  }

  // Handle Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    const message = `${field} already exists`
    error = new ApiError(400, message)
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = new ApiError(401, 'Invalid token')
  }

  if (err.name === 'TokenExpiredError') {
    error = new ApiError(401, 'Token expired')
  }

  const statusCode = error.statusCode || 500
  const message = error.message || 'Internal Server Error'

  const response = {
    success: false,
    statusCode,
    message,
    ...(error.errors && { errors: error.errors }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  }

  res.status(statusCode).json(response)
}

export default errorHandler
