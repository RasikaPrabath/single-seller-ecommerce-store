import { createSlice } from '@reduxjs/toolkit'

// Initial state
const initialState = {
  items: [],
  totalPrice: 0,
  totalQuantity: 0,
  isLoading: false,
  error: null,
}

// Cart slice
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Add item
    addToCart: (state, action) => {
      const existingItem = state.items.find((item) => item.productId === action.payload.productId)

      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1
      } else {
        state.items.push(action.payload)
      }

      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      )
    },

    // Remove item
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.productId !== action.payload)
      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      )
    },

    // Update quantity
    updateQuantity: (state, action) => {
      const item = state.items.find((item) => item.productId === action.payload.productId)
      if (item) {
        item.quantity = action.payload.quantity
      }
      state.totalQuantity = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
      )
    },

    // Clear cart
    clearCart: (state) => {
      state.items = []
      state.totalPrice = 0
      state.totalQuantity = 0
    },

    // Set loading
    setLoading: (state, action) => {
      state.isLoading = action.payload
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const { addToCart, removeFromCart, updateQuantity, clearCart, setLoading, setError } = cartSlice.actions

export default cartSlice.reducer
