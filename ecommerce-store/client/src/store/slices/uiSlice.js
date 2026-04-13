import { createSlice } from '@reduxjs/toolkit'

// Initial state
const initialState = {
  sidebarOpen: false,
  modalOpen: false,
  theme: localStorage.getItem('theme') || 'light',
  notification: null,
}

// UI slice
const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    // Toggle sidebar
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },

    // Open sidebar
    openSidebar: (state) => {
      state.sidebarOpen = true
    },

    // Close sidebar
    closeSidebar: (state) => {
      state.sidebarOpen = false
    },

    // Toggle modal
    toggleModal: (state) => {
      state.modalOpen = !state.modalOpen
    },

    // Open modal
    openModal: (state) => {
      state.modalOpen = true
    },

    // Close modal
    closeModal: (state) => {
      state.modalOpen = false
    },

    // Toggle theme
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', state.theme)
    },

    // Set theme
    setTheme: (state, action) => {
      state.theme = action.payload
      localStorage.setItem('theme', action.payload)
    },

    // Show notification
    showNotification: (state, action) => {
      state.notification = action.payload
    },

    // Clear notification
    clearNotification: (state) => {
      state.notification = null
    },
  },
})

export const {
  toggleSidebar,
  openSidebar,
  closeSidebar,
  toggleModal,
  openModal,
  closeModal,
  toggleTheme,
  setTheme,
  showNotification,
  clearNotification,
} = uiSlice.actions

export default uiSlice.reducer
