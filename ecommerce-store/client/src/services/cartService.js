import axiosInstance from './axiosInstance'

// Get cart
export const getCart = async () => {
  const response = await axiosInstance.get('/cart')
  return response.data
}

// Add to cart
export const addToCart = async (productId, quantity) => {
  const response = await axiosInstance.post('/cart/add', { productId, quantity })
  return response.data
}

// Update cart item
export const updateCartItem = async (productId, quantity) => {
  const response = await axiosInstance.put(`/cart/${productId}`, { quantity })
  return response.data
}

// Remove from cart
export const removeFromCart = async (productId) => {
  const response = await axiosInstance.delete(`/cart/${productId}`)
  return response.data
}

// Clear cart
export const clearCart = async () => {
  const response = await axiosInstance.delete('/cart')
  return response.data
}
