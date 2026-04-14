import Order from '../models/Order.js'
import Product from '../models/Product.js'
import Cart from '../models/Cart.js'
import User from '../models/User.js'
import ApiError from '../utils/ApiError.js'
import ApiResponse from '../utils/ApiResponse.js'
import asyncHandler from '../utils/asyncHandler.js'

/**
 * Generate unique order number
 */
const generateOrderNumber = () => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `ORD-${timestamp}-${random}`
}

/**
 * Create order from cart
 */
export const createOrder = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const {
    items,
    shippingAddress,
    paymentMethod,
    shippingCost = 0,
    tax = 0,
    discount = 0,
  } = req.body

  // Validate items
  if (!items || items.length === 0) {
    throw new ApiError(400, 'Order must contain at least one item')
  }

  // Validate shipping address
  if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.zipCode) {
    throw new ApiError(400, 'Complete shipping address is required')
  }

  // Validate payment method
  if (!paymentMethod || !['credit_card', 'paypal', 'bank_transfer'].includes(paymentMethod)) {
    throw new ApiError(400, 'Valid payment method is required')
  }

  let totalAmount = 0
  const orderItems = []

  // Process each item and validate stock
  for (const item of items) {
    const product = await Product.findById(item.product || item.productId)
    if (!product) {
      throw new ApiError(404, `Product not found: ${item.product || item.productId}`)
    }

    if (product.stock < item.quantity) {
      throw new ApiError(400, `Insufficient stock for ${product.name}`)
    }

    const itemTotal = product.price * item.quantity
    totalAmount += itemTotal

    orderItems.push({
      product: product._id,
      quantity: item.quantity,
      price: product.price,
    })

    // Update product stock
    product.stock -= item.quantity
    if (product.stock === 0) {
      product.status = 'out_of_stock'
    }
    await product.save()
  }

  // Calculate final total
  totalAmount = totalAmount + shippingCost + tax - discount

  // Create order
  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    user: userId,
    items: orderItems,
    totalAmount,
    shippingCost,
    tax,
    discount,
    paymentMethod,
    shippingAddress,
    status: 'pending',
    paymentStatus: 'pending',
  })

  // Clear user's cart
  await Cart.deleteOne({ user: userId })

  // Populate order with product details
  await order.populate('items.product')
  await order.populate('user', 'name email')

  res.status(201).json(
    new ApiResponse(201, order, 'Order created successfully')
  )
})

/**
 * Get order history for user
 */
export const getOrderHistory = asyncHandler(async (req, res) => {
  const userId = req.user._id
  const { status, page = 1, limit = 10 } = req.query

  const query = { user: userId }
  if (status) {
    query.status = status
  }

  const orders = await Order.find(query)
    .populate('items.product')
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit)

  const total = await Order.countDocuments(query)

  res.status(200).json(
    new ApiResponse(
      200,
      {
        orders,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
      'Order history fetched successfully'
    )
  )
})

/**
 * Get order by ID
 */
export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params
  const userId = req.user._id

  const order = await Order.findById(id).populate('items.product').populate('user', 'name email')

  if (!order) {
    throw new ApiError(404, 'Order not found')
  }

  // Check if user owns this order (unless admin)
  if (order.user._id.toString() !== userId && req.user.role !== 'admin') {
    throw new ApiError(403, 'You do not have permission to view this order')
  }

  res.status(200).json(
    new ApiResponse(200, order, 'Order fetched successfully')
  )
})

/**
 * Cancel order
 */
export const cancelOrder = asyncHandler(async (req, res) => {
  const { id } = req.params
  const userId = req.user._id

  const order = await Order.findById(id)

  if (!order) {
    throw new ApiError(404, 'Order not found')
  }

  // Check if user owns this order
  if (order.user.toString() !== userId && req.user.role !== 'admin') {
    throw new ApiError(403, 'You do not have permission to cancel this order')
  }

  // Can only cancel pending or confirmed orders
  if (!['pending', 'confirmed'].includes(order.status)) {
    throw new ApiError(400, 'Cannot cancel order with current status')
  }

  // Restore product stock
  for (const item of order.items) {
    const product = await Product.findById(item.product)
    if (product) {
      product.stock += item.quantity
      if (product.status === 'out_of_stock') {
        product.status = 'in_stock'
      }
      await product.save()
    }
  }

  order.status = 'cancelled'
  order.paymentStatus = 'refunded'
  await order.save()

  res.status(200).json(
    new ApiResponse(200, order, 'Order cancelled successfully')
  )
})

/**
 * Get all orders (admin)
 */
export const getAllOrders = asyncHandler(async (req, res) => {
  const { status, paymentStatus, page = 1, limit = 10 } = req.query

  const query = {}
  if (status) {
    query.status = status
  }
  if (paymentStatus) {
    query.paymentStatus = paymentStatus
  }

  const orders = await Order.find(query)
    .populate('items.product')
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit)

  const total = await Order.countDocuments(query)

  res.status(200).json(
    new ApiResponse(
      200,
      {
        orders,
        pagination: {
          total,
          page: parseInt(page),
          pages: Math.ceil(total / limit),
        },
      },
      'Orders fetched successfully'
    )
  )
})

/**
 * Update order (admin)
 */
export const updateOrder = asyncHandler(async (req, res) => {
  const { id } = req.params
  const { status, paymentStatus, trackingNumber, notes } = req.body

  const order = await Order.findById(id)

  if (!order) {
    throw new ApiError(404, 'Order not found')
  }

  if (status) {
    order.status = status
  }
  if (paymentStatus) {
    order.paymentStatus = paymentStatus
  }
  if (trackingNumber) {
    order.trackingNumber = trackingNumber
  }
  if (notes) {
    order.notes = notes
  }

  await order.save()

  await order.populate('items.product')
  await order.populate('user', 'name email')

  res.status(200).json(
    new ApiResponse(200, order, 'Order updated successfully')
  )
})

/**
 * Process payment
 */
export const processPayment = asyncHandler(async (req, res) => {
  const { id } = req.params
  const userId = req.user._id
  const { paymentData } = req.body

  const order = await Order.findById(id)

  if (!order) {
    throw new ApiError(404, 'Order not found')
  }

  if (order.user.toString() !== userId && req.user.role !== 'admin') {
    throw new ApiError(403, 'You do not have permission to process this order')
  }

  // TODO: Integrate with payment gateway (Stripe)
  // For now, just mark as completed
  order.paymentStatus = 'completed'
  order.status = 'confirmed'
  await order.save()

  await order.populate('items.product')
  await order.populate('user', 'name email')

  res.status(200).json(
    new ApiResponse(200, order, 'Payment processed successfully')
  )
})
