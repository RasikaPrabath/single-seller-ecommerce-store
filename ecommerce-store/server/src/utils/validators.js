/**
 * Backend Validation Utilities
 * Helper functions for validating data
 */

// Validate email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate password strength
export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
  return passwordRegex.test(password)
}

// Validate phone number
export const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/
  return phoneRegex.test(phone.replace(/\s/g, ''))
}

// Validate URL
export const validateURL = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Check if value is empty
export const isEmpty = (value) => {
  return value === undefined || value === null || value === ''
}

// Validate object has required fields
export const validateRequiredFields = (obj, requiredFields) => {
  return requiredFields.every((field) => !isEmpty(obj[field]))
}

// Validate MongoDB ObjectId
export const validateObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id)
}

// Sanitize object - remove null/undefined values
export const sanitizeObject = (obj) => {
  return Object.entries(obj)
    .filter(([, value]) => !isEmpty(value))
    .reduce((acc, [key, value]) => {
      acc[key] = value
      return acc
    }, {})
}
