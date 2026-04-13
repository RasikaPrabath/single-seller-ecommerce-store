import { useDispatch, useSelector } from 'react-redux'
import { addToCart as addToCartAction, removeFromCart, updateQuantity } from '../store/slices/cartSlice'

export const useCart = () => {
  const dispatch = useDispatch()
  const cart = useSelector((state) => state.cart)

  const addToCart = (product, quantity = 1) => {
    dispatch(
      addToCartAction({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity,
      })
    )
  }

  const removeItem = (productId) => {
    dispatch(removeFromCart(productId))
  }

  const updateItemQuantity = (productId, quantity) => {
    dispatch(updateQuantity({ productId, quantity }))
  }

  return {
    items: cart.items,
    totalPrice: cart.totalPrice,
    totalQuantity: cart.totalQuantity,
    addToCart,
    removeItem,
    updateItemQuantity,
  }
}
