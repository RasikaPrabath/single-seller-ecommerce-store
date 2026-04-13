import axiosInstance from './axiosInstance'

// Login
export const loginUser = async (email, password) => {
  const response = await axiosInstance.post('/auth/login', { email, password })
  return response.data
}

// Register
export const registerUser = async (userData) => {
  const response = await axiosInstance.post('/auth/register', userData)
  return response.data
}

// Logout
export const logoutUser = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

// Get current user
export const getCurrentUser = async () => {
  const response = await axiosInstance.get('/auth/me')
  return response.data
}

// Update profile
export const updateProfile = async (userData) => {
  const response = await axiosInstance.put('/auth/profile', userData)
  return response.data
}

// Change password
export const changePassword = async (oldPassword, newPassword) => {
  const response = await axiosInstance.post('/auth/change-password', {
    oldPassword,
    newPassword,
  })
  return response.data
}

// Forgot password
export const forgotPassword = async (email) => {
  const response = await axiosInstance.post('/auth/forgot-password', { email })
  return response.data
}

// Reset password
export const resetPassword = async (token, password, confirmPassword) => {
  const response = await axiosInstance.post('/auth/reset-password', {
    token,
    password,
    confirmPassword,
  })
  return response.data
}
