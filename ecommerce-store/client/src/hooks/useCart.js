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
    if (user?._id) {
      fetchCartFromBackend()
    }
  }, [user?._id])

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
      
      // Optimistic update
      dispatch(
        addToCartAction({
          productId: product._id || product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity,
        })
      )
      
      // Only sync with backend if user is authenticated
      if (user?._id) {
        console.log('👤 User authenticated:', user._id)
        console.log('Syncing cart with backend for product:', product._id || product.id)
        const response = await cartService.addToCart(product._id || product.id, quantity)
        console.log('✅ Cart sync response:', response)
      } else {
        console.warn('⚠️ User not authenticated - cart not syncing to database')
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('❌ Failed to add to cart - Full error:', err)
      console.error('Error status:', err.response?.status)
      console.error('Error response:', err.response?.data)
      const errorMsg = err.response?.data?.message || err.message || 'Failed to add to cart'
      dispatch(setError(errorMsg))
      // Revert optimistic update on error by fetching fresh cart
      if (user?._id) {
        await fetchCartFromBackend()
      }
    } finally {
      dispatch(setLoading(false))
    }
  }

  const remove = async (productId) => {
    try {
      dispatch(setLoading(true))
      
      // Optimistic update
      dispatch(removeFromCart(productId))
      
      // Only sync with backend if user is authenticated
      if (user?._id) {
        await cartService.removeFromCart(productId)
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to remove from cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to remove from cart'))
      // Revert optimistic update on error
      if (user?._id) {
        fetchCartFromBackend()
      } else {
        dispatch(setLoading(false))
      }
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
      
      // Optimistic update
      dispatch(updateQuantity({ productId, quantity }))
      
      // Only sync with backend if user is authenticated
      if (user?._id) {
        await cartService.updateCartItem(productId, quantity)
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to update cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to update cart'))
      // Revert optimistic update on error
      if (user?._id) {
        fetchCartFromBackend()
      } else {
        dispatch(setLoading(false))
      }
    } finally {
      dispatch(setLoading(false))
    }
  }

  const clearCart = async () => {
    try {
      dispatch(setLoading(true))
      
      // Optimistic update
      dispatch(clearCartAction())
      
      // Only sync with backend if user is authenticated
      if (user?._id) {
        await cartService.clearCart()
      }
      
      dispatch(setError(null))
    } catch (err) {
      console.error('Failed to clear cart:', err)
      dispatch(setError(err.response?.data?.message || 'Failed to clear cart'))
      // Revert optimistic update on error
      if (user?._id) {
        fetchCartFromBackend()
      } else {
        dispatch(setLoading(false))
      }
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
