import { useState, useEffect } from 'react'
import * as productService from '../services/productService'

export const useProduct = (productSlug) => {
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (productSlug) {
      const fetchProduct = async () => {
        try {
          setIsLoading(true)
          // Use getProductBySlug instead of getProductById - slug is passed from route param
          const response = await productService.getProductBySlug(productSlug)
          // Extract data from ApiResponse wrapper
          const productData = response.data || response
          setProduct(productData)
          setError(null)
        } catch (err) {
          setError(err.message)
          setProduct(null)
        } finally {
          setIsLoading(false)
        }
      }

      fetchProduct()
    }
  }, [productSlug])

  return { product, isLoading, error }
}

export const useProducts = (filters = {}) => {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true)
        const data = await productService.getAllProducts(filters)
        setProducts(data)
        setError(null)
      } catch (err) {
        setError(err.message)
        setProducts([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [filters])

  return { products, isLoading, error }
}

export const useSearchProducts = (query) => {
  const [searchResults, setSearchResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (query.trim().length > 0) {
      const searchProducts = async () => {
        try {
          setIsLoading(true)
          const data = await productService.searchProducts(query)
          setSearchResults(data)
          setError(null)
        } catch (err) {
          setError(err.message)
          setSearchResults([])
        } finally {
          setIsLoading(false)
        }
      }

      const timeout = setTimeout(searchProducts, 300) // Debounce
      return () => clearTimeout(timeout)
    } else {
      setSearchResults([])
    }
  }, [query])

  return { searchResults, isLoading, error }
}
