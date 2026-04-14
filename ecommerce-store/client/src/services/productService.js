import axiosInstance from './axiosInstance'

// Get all products with filters
export const getAllProducts = async (filters = {}) => {
  const response = await axiosInstance.get('/products', { params: filters })
  return response.data
}

// Get product by ID
export const getProductById = async (id) => {
  const response = await axiosInstance.get(`/products/id/${id}`)
  return response.data
}

// Get product by slug
export const getProductBySlug = async (slug) => {
  const response = await axiosInstance.get(`/products/${slug}`)
  return response.data
}

// Search products
export const searchProducts = async (query) => {
  const response = await axiosInstance.get('/products/search', { params: { q: query } })
  return response.data
}

// Get featured products
export const getFeaturedProducts = async () => {
  const response = await axiosInstance.get('/products/featured')
  return response.data
}

// Get products by category
export const getProductsByCategory = async (category) => {
  const response = await axiosInstance.get(`/products/category/${category}`)
  return response.data
}

// Create product (admin)
export const createProduct = async (formData) => {
  const response = await axiosInstance.post('/products', formData)
  return response.data
}

// Update product (admin)
export const updateProduct = async (id, formData) => {
  const response = await axiosInstance.put(`/products/${id}`, formData)
  return response.data
}

// Delete product (admin)
export const deleteProduct = async (id) => {
  const response = await axiosInstance.delete(`/products/${id}`)
  return response.data
}
