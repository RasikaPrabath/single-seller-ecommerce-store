import axiosInstance from './axiosInstance'

const authService = {
  // Login
  login: async (credentials) => {
    const { email, password } = credentials
    const response = await axiosInstance.post('/auth/login', { email, password })
    return response
  },

  // Register
  register: async (userData) => {
    const response = await axiosInstance.post('/auth/register', userData)
    return response
  },

  // Refresh token
  refresh: async () => {
    // Try to get refresh token from localStorage (for localStorage-based auth)
    const refreshToken = localStorage.getItem('refreshToken')
    if (!refreshToken) {
      throw new Error('No refresh token available')
    }
    const response = await axiosInstance.post('/auth/refresh', { refreshToken })
    return response
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  // Get current user
  getCurrentUser: async () => {
    const response = await axiosInstance.get('/auth/me')
    return response.data
  },

  // Update profile
  updateProfile: async (userData) => {
    const response = await axiosInstance.put('/auth/profile', userData)
    return response.data
  },

  // Change password
  changePassword: async (oldPassword, newPassword) => {
    const response = await axiosInstance.post('/auth/change-password', {
      oldPassword,
      newPassword,
    })
    return response.data
  },

  // Forgot password
  forgotPassword: async (email) => {
    const response = await axiosInstance.post('/auth/forgot-password', { email })
    return response.data
  },

  // Reset password
  resetPassword: async (token, password, confirmPassword) => {
    const response = await axiosInstance.post('/auth/reset-password', {
      token,
      password,
      confirmPassword,
    })
    return response.data
  },
}

export { authService }
