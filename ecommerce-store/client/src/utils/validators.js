// Validate email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate password
export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
  return passwordRegex.test(password)
}

// Validate phone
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

// Validate credit card
export const validateCreditCard = (cardNumber) => {
  const cleaned = cardNumber.replace(/\D/g, '')
  return cleaned.length >= 13 && cleaned.length <= 19
}

// Check if string is empty
export const isEmpty = (value) => {
  return value === undefined || value === null || value === ''
}

// Validate required fields
export const validateRequiredFields = (obj) => {
  return Object.values(obj).every((value) => !isEmpty(value))
}
