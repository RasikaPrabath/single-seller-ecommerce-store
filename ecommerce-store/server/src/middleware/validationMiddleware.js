import { validationResult } from 'express-validator'
import ApiError from '../utils/ApiError.js'

/**
 * Validation Results Middleware
 * Checks express-validator results and handles errors
 */
const validationMiddleware = (req, res, next) => {
  const errors = validationResult(req)

  if (!errors.isEmpty()) {
    const extractedErrors = []
    errors.array().forEach((error) => {
      extractedErrors.push({
        field: error.param,
        message: error.msg,
      })
    })

    throw new ApiError(400, 'Validation failed', extractedErrors)
  }

  next()
}

export default validationMiddleware
