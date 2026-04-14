import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import Product from '../models/Product.js'
import { cloudinaryService } from '../services/cloudinaryService.js'
import { validateRequiredFields } from '../utils/validators.js'
import cloudinary from '../config/cloudinary.js'

/**
 * Product Controller
 * Handles product-related operations
 */

// Helper: Generate slug from name
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

// Get all products with filters
export const getAllProducts = asyncHandler(async (req, res) => {
  const { category, minPrice, maxPrice, search, page = 1, limit = 10, featured } = req.query

  let filter = { isActive: true }

  if (category) filter.category = category
  if (featured === 'true') filter.isFeatured = true

  if (minPrice || maxPrice) {
    filter.price = {}
    if (minPrice) filter.price.$gte = parseFloat(minPrice)
    if (maxPrice) filter.price.$lte = parseFloat(maxPrice)
  }

  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ]
  }

  const pageNum = Math.max(1, parseInt(page) || 1)
  const limitNum = Math.max(1, parseInt(limit) || 10)
  const skip = (pageNum - 1) * limitNum

  const products = await Product.find(filter).skip(skip).limit(limitNum).lean()
  const total = await Product.countDocuments(filter)
  const pages = Math.ceil(total / limitNum)

  res.status(200).json(
    new ApiResponse(
      200,
      { products, total, page: pageNum, limit: limitNum, pages },
      'Products retrieved'
    )
  )
})

// Get featured products
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isFeatured: true, isActive: true }).limit(8)

  res.status(200).json(new ApiResponse(200, products, 'Featured products retrieved'))
})

// Get product by ID
export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params

  const product = await Product.findById(id)
  if (!product) {
    throw new ApiError(404, 'Product not found')
  }

  res.status(200).json(new ApiResponse(200, product, 'Product retrieved'))
})

// Get product by slug
export const getProductBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params

  const product = await Product.findOne({ slug, isActive: true })
  if (!product) {
    throw new ApiError(404, 'Product not found')
  }

  res.status(200).json(new ApiResponse(200, product, 'Product retrieved'))
})

// Search products
export const searchProducts = asyncHandler(async (req, res) => {
  const { q } = req.query

  if (!q || q.trim().length === 0) {
    throw new ApiError(400, 'Search query is required')
  }

  const products = await Product.find({
    $or: [
      { name: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
      { category: { $regex: q, $options: 'i' } },
    ],
    isActive: true,
  }).limit(20)

  res.status(200).json(new ApiResponse(200, products, 'Search results'))
})

// Get products by category
export const getProductsByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params
  const { page = 1, limit = 10 } = req.query

  const skip = (parseInt(page) - 1) * parseInt(limit)
  const products = await Product.find({ category, isActive: true })
    .skip(skip)
    .limit(parseInt(limit))
  const total = await Product.countDocuments({ category, isActive: true })

  res.status(200).json(
    new ApiResponse(200, { products, total, page: parseInt(page) }, 'Products retrieved')
  )
})

// Create product (admin)
export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, originalPrice, category, stock, sku, isFeatured } = req.body

  // Validate required fields
  if (!validateRequiredFields({ name, description, price, category, stock }, ['name', 'description', 'price', 'category', 'stock'])) {
    throw new ApiError(400, 'Missing required fields: name, description, price, category, stock')
  }

  // Validate file upload
  if (!req.file) {
    throw new ApiError(400, 'Product image is required')
  }

  // Check if product with same name exists
  const existingProduct = await Product.findOne({ name: name.trim() })
  if (existingProduct) {
    throw new ApiError(409, 'Product with this name already exists')
  }

  console.log('📸 Processing product image...')

  let imageUrl
  
  // Try Cloudinary upload if credentials exist
  if (process.env.CLOUDINARY_NAME && process.env.CLOUDINARY_API_KEY) {
    try {
      console.log('Uploading to Cloudinary...')
      const uploadedImage = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'ecommerce/products', resource_type: 'auto' },
          (error, result) => {
            if (error) reject(error)
            else resolve(result)
          }
        )
        stream.end(req.file.buffer)
      })
      imageUrl = uploadedImage.secure_url
      console.log('✅ Image uploaded to Cloudinary')
    } catch (cloudinaryError) {
      console.warn('⚠️  Cloudinary upload failed:', cloudinaryError.message)
      // Fallback to base64
      imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
      console.log('✅ Using base64 image as fallback')
    }
  } else {
    // No Cloudinary credentials, use base64
    console.log('⚠️  Cloudinary not configured, using base64 image')
    imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
  }

  const slug = generateSlug(name)

  // Create product
  const product = await Product.create({
    name: name.trim(),
    slug,
    description: description.trim(),
    price: parseFloat(price),
    originalPrice: originalPrice ? parseFloat(originalPrice) : null,
    category: category.trim(),
    image: imageUrl,
    stock: parseInt(stock),
    sku: sku ? sku.trim() : slug,
    isFeatured: isFeatured === 'true' || isFeatured === true,
    isActive: true,
  })

  console.log('✅ Product created:', { id: product._id, name: product.name })

  res.status(201).json(new ApiResponse(201, product, 'Product created successfully'))
})

// Update product (admin)
export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params
  const { name, description, price, originalPrice, category, stock, sku, isFeatured, isActive } = req.body

  const product = await Product.findById(id)
  if (!product) {
    throw new ApiError(404, 'Product not found')
  }

  // Update fields
  if (name) product.name = name.trim()
  if (description) product.description = description.trim()
  if (price) product.price = parseFloat(price)
  if (originalPrice) product.originalPrice = parseFloat(originalPrice)
  if (category) product.category = category.trim()
  if (stock !== undefined) product.stock = parseInt(stock)
  if (sku) product.sku = sku.trim()
  if (isFeatured !== undefined) product.isFeatured = isFeatured === 'true' || isFeatured === true
  if (isActive !== undefined) product.isActive = isActive === 'true' || isActive === true

  // Handle new image upload
  if (req.file) {
    console.log('📸 Processing new product image...')

    let imageUrl
    
    // Try Cloudinary upload if credentials exist
    if (process.env.CLOUDINARY_NAME && process.env.CLOUDINARY_API_KEY) {
      try {
        console.log('Uploading to Cloudinary...')
        const uploadedImage = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: 'ecommerce/products', resource_type: 'auto' },
            (error, result) => {
              if (error) reject(error)
              else resolve(result)
            }
          )
          stream.end(req.file.buffer)
        })
        imageUrl = uploadedImage.secure_url
        console.log('✅ Image uploaded to Cloudinary')
      } catch (cloudinaryError) {
        console.warn('⚠️  Cloudinary upload failed:', cloudinaryError.message)
        // Fallback to base64
        imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
        console.log('✅ Using base64 image as fallback')
      }
    } else {
      // No Cloudinary credentials, use base64
      console.log('⚠️  Cloudinary not configured, using base64 image')
      imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`
    }

    product.image = imageUrl
  }

  // Update slug if name changed
  if (name) {
    product.slug = generateSlug(name)
  }

  await product.save()

  console.log('✅ Product updated:', { id: product._id, name: product.name })

  res.status(200).json(new ApiResponse(200, product, 'Product updated successfully'))
})

// Delete product (admin)
export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params

  const product = await Product.findById(id)
  if (!product) {
    throw new ApiError(404, 'Product not found')
  }

  await Product.findByIdAndDelete(id)

  console.log('✅ Product deleted:', { id })

  res.status(200).json(new ApiResponse(200, {}, 'Product deleted successfully'))
})
