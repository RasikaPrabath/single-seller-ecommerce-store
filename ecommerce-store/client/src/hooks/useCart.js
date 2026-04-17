import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart as addToCartAction, removeFromCart, updateQuantity, clearCart as clearCartAction, setLoading, setError } from '../store/slices/cartSlice'
import * as cartService from '../services/cartService'
import { useAuth } from './useAuth'

export const useCart = () => {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart)
  const { user } = useAuth()

  // Fetch cart on mount and when user changes
  useEffect(() => {
    fetchCartFromBackend()
  }, [])

  const fetchCartFromBackend = async () => {
    try {
      dispatch(setLoading(true))
      const response = await cartService.getCart()
      
      // Clear local cart first
      dispatch(clearCartAction())
      
      // Populate cart with backend data
      if (response.data?.items && response.data.items.length > 0) {
        response.data.items.forEach((item) => {
          dispatch(
            addToCartAction({
              productId: item.product._id,
              name: item.product.name,
              price: item.product.price,
              image: item.product.image,
              quantity: item.quantity,
            })
          )
        })
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to fetch cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to fetch cart'))
    } finally {
      dispatch(setLoading(false))
    }
  }

  const addToCart = async (product, quantity = 1) => {
    try {
      dispatch(setLoading(true))
      
      // Sync with backend using sessionId
      await cartService.addToCart(product._id || product.id, quantity)
      
      // Fetch updated cart from backend
      const response = await cartService.getCart()
      dispatch(clearCartAction())
      
      if (response.data?.items && response.data.items.length > 0) {
        response.data.items.forEach((item) => {
          dispatch(
            addToCartAction({
              productId: item.product._id,
              name: item.product.name,
              price: item.product.price,
              image: item.product.image,
              quantity: item.quantity,
            })
          )
        })
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to add to cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to add to cart'))
    } finally {
      dispatch(setLoading(false))
    }
  }

  const remove = async (productId) => {
    try {
      dispatch(setLoading(true))
      
      // Sync with backend using sessionId
      await cartService.removeFromCart(productId)
      
      // Fetch updated cart
      const response = await cartService.getCart()
      dispatch(clearCartAction())
      
      if (response.data?.items && response.data.items.length > 0) {
        response.data.items.forEach((item) => {
          dispatch(
            addToCartAction({
              productId: item.product._id,
              name: item.product.name,
              price: item.product.price,
              image: item.product.image,
              quantity: item.quantity,
            })
          )
        })
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to remove from cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to remove from cart'))
    } finally {
      dispatch(setLoading(false))
    }
  }

  const updateQty = async (productId, quantity) => {
    try {
      if (quantity < 1) {
        await remove(productId)
        return
      }
      
      dispatch(setLoading(true))
      
      // Sync with backend using sessionId
      await cartService.updateCartItem(productId, quantity)
      
      // Fetch updated cart
      const response = await cartService.getCart()
      dispatch(clearCartAction())
      
      if (response.data?.items && response.data.items.length > 0) {
        response.data.items.forEach((item) => {
          dispatch(
            addToCartAction({
              productId: item.product._id,
              name: item.product.name,
              price: item.product.price,
              image: item.product.image,
              quantity: item.quantity,
            })
          )
        })
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to update cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to update cart'))
    } finally {
      dispatch(setLoading(false))
    }
  }

  const clearCart = async () => {
    try {
      dispatch(setLoading(true))
      
      // Sync with backend using sessionId
      await cartService.clearCart()
      
      dispatch(clearCartAction())
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to clear cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to clear cart'))
    } finally {
      dispatch(setLoading(false))
    }
  }

  return {
    items: cart.items,
    subtotal: cart.totalPrice,
    totalPrice: cart.totalPrice,
    totalQuantity: cart.totalQuantity,
    addToCart,
    remove,
    removeItem: remove,
    updateQty,
    updateItemQuantity: updateQty,
    clearCart,
    isLoading: cart.isLoading,
    error: cart.error,
  }
}
