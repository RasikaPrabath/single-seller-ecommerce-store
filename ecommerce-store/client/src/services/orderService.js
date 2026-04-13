import axiosInstance from './axiosInstance'

// Get all orders
export const getOrders = async (filters = {}) => {
  const response = await axiosInstance.get('/orders', { params: filters })
  return response.data
}

// Get order by ID
export const getOrderById = async (id) => {
  const response = await axiosInstance.get(`/orders/${id}`)
  return response.data
}

// Create order
export const createOrder = async (orderData) => {
  const response = await axiosInstance.post('/orders', orderData)
  return response.data
}

// Update order (admin)
export const updateOrder = async (id, updateData) => {
  const response = await axiosInstance.put(`/orders/${id}`, updateData)
  return response.data
}

// Cancel order
export const cancelOrder = async (id) => {
  const response = await axiosInstance.post(`/orders/${id}/cancel`)
  return response.data
}

// Process payment
export const processPayment = async (orderId, paymentData) => {
  const response = await axiosInstance.post(`/orders/${orderId}/payment`, paymentData)
  return response.data
}

// Get order history
export const getOrderHistory = async () => {
  const response = await axiosInstance.get('/orders/me/history')
  return response.data
}
