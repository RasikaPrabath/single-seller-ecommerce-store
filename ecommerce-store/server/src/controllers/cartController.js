import Cart from '../models/Cart.js'
import Product from '../models/Product.js'
import ApiError from '../utils/ApiError.js'
import ApiResponse from '../utils/ApiResponse.js'
import asyncHandler from '../utils/asyncHandler.js'

/**
 * Get user's cart using sessionId
 */
export const getCart = asyncHandler(async (req, res) => {
  const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'guest'

  let cart = await Cart.findOne({ user: sessionId }).populate('items.product')

  if (!cart) {
    cart = await Cart.create({
      user: sessionId,
      items: [],
      totalItems: 0,
      totalPrice: 0,
    })
  }

  res.status(200).json(
    new ApiResponse(200, cart, 'Cart fetched successfully')
  )
})

/**
 * Add item to cart using sessionId
 */
export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity = 1 } = req.body
  const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'guest'

  console.log('🛒 Adding to cart:', { sessionId, productId, quantity })

  // Validate product exists
  const product = await Product.findById(productId)
  if (!product) {
    console.log('❌ Product not found:', productId)
    throw new ApiError(404, 'Product not found')
  }

  console.log('✅ Product found:', { productId, productName: product.name, stock: product.stock })

  // Check stock
  if (product.stock < quantity) {
    console.log('❌ Insufficient stock:', { required: quantity, available: product.stock })
    throw new ApiError(400, 'Insufficient stock available')
  }

  // Get or create cart
  let cart = await Cart.findOne({ user: sessionId })
  if (!cart) {
    console.log('📋 Cart not found, creating new cart for session:', sessionId)
    cart = await Cart.create({
      user: sessionId,
      items: [],
      totalItems: 0,
      totalPrice: 0,
    })
  }

  console.log('📋 Current cart items:', cart.items.length)

  // Check if item already exists
  const existingItem = cart.items.find(
    (item) => item.product.toString() === productId
  )

  if (existingItem) {
    console.log('📝 Item already in cart, updating quantity:', { oldQty: existingItem.quantity, newQty: existingItem.quantity + quantity })
    existingItem.quantity += quantity
  } else {
    console.log('➕ Adding new item to cart')
    cart.items.push({
      product: productId,
      quantity,
      price: product.price,
    })
  }

  // Update totals
  cart.totalItems = cart.items.reduce((total, item) => total + item.quantity, 0)
  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  await cart.save()
  console.log('💾 Cart saved successfully:', { totalItems: cart.totalItems, totalPrice: cart.totalPrice })

  await cart.populate('items.product')

  res.status(200).json(
    new ApiResponse(200, cart, 'Item added to cart successfully')
  )
})

/**
 * Update cart item quantity using sessionId
 */
export const updateCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.params
  const { quantity } = req.body
  const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'guest'

  if (!quantity || quantity < 1) {
    throw new ApiError(400, 'Quantity must be at least 1')
  }

  // Check product exists
  const product = await Product.findById(productId)
  if (!product) {
    throw new ApiError(404, 'Product not found')
  }

  // Check stock
  if (product.stock < quantity) {
    throw new ApiError(400, 'Insufficient stock available')
  }

  const cart = await Cart.findOne({ user: sessionId })
  if (!cart) {
    throw new ApiError(404, 'Cart not found')
  }

  const cartItem = cart.items.find(
    (item) => item.product.toString() === productId
  )
  if (!cartItem) {
    throw new ApiError(404, 'Item not found in cart')
  }

  cartItem.quantity = quantity

  // Update totals
  cart.totalItems = cart.items.reduce((total, item) => total + item.quantity, 0)
  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  await cart.save()
  await cart.populate('items.product')

  res.status(200).json(
    new ApiResponse(200, cart, 'Cart item updated successfully')
  )
})

/**
 * Remove item from cart using sessionId
 */
export const removeFromCart = asyncHandler(async (req, res) => {
  const { productId } = req.params
  const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'guest'

  const cart = await Cart.findOne({ user: sessionId })
  if (!cart) {
    throw new ApiError(404, 'Cart not found')
  }

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId
  )

  // Update totals
  cart.totalItems = cart.items.reduce((total, item) => total + item.quantity, 0)
  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  if (cart.items.length === 0) {
    await Cart.deleteOne({ _id: cart._id })
    return res.status(200).json(
      new ApiResponse(200, { items: [], totalPrice: 0, totalItems: 0 }, 'Cart cleared successfully')
    )
  }

  await cart.save()
  await cart.populate('items.product')

  res.status(200).json(
    new ApiResponse(200, cart, 'Item removed from cart successfully')
  )
})

/**
 * Clear cart using sessionId
 */
export const clearCart = asyncHandler(async (req, res) => {
  const sessionId = req.headers['x-session-id'] || req.query.sessionId || 'guest'

  await Cart.deleteOne({ user: sessionId })

  res.status(200).json(
    new ApiResponse(200, { items: [], totalPrice: 0, totalItems: 0 }, 'Cart cleared successfully')
  )
})
