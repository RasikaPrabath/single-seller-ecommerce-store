import { createSlice } from '@reduxjs/toolkit'

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  token: localStorage.getItem('token') || null,
}

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Login
    loginStart: (state) => {
      state.isLoading = true
      state.error = null
    },
    loginSuccess: (state, action) => {
      state.isLoading = false
      state.isAuthenticated = true
      state.user = action.payload.user
      state.token = action.payload.token
      localStorage.setItem('token', action.payload.token)
    },
    loginFailure: (state, action) => {
      state.isLoading = false
      state.error = action.payload
    },

    // Logout
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.token = null
      state.error = null
      localStorage.removeItem('token')
    },

    // Set user
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
    },

    // Clear error
    clearError: (state) => {
      state.error = null
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, setUser, clearError } =
  authSlice.actions

export default authSlice.reducer
