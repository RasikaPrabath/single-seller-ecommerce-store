import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import User from '../models/User.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

/**
 * Auth Controller
 * Handles user authentication operations
 */

const generateAccessToken = (userId) => {
  return jwt.sign(
    { _id: userId },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  )
}

// Register user
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, confirmPassword } = req.body

  console.log('📝 Registration attempt:', { name, email, passwordLength: password?.length })

  // Validate input
  if (!name || !email || !password || !confirmPassword) {
    console.log('❌ Missing fields')
    throw new ApiError(400, 'All fields are required')
  }

  if (password !== confirmPassword) {
    console.log('❌ Passwords do not match')
    throw new ApiError(400, 'Passwords do not match')
  }

  if (password.length < 6) {
    console.log('❌ Password too short:', password.length)
    throw new ApiError(400, 'Password must be at least 6 characters')
  }

  // Check if user already exists
  console.log('🔍 Checking if email exists...')
  const existingUser = await User.findOne({ email: email.toLowerCase() })
  if (existingUser) {
    console.log('❌ Email already registered:', email)
    throw new ApiError(409, 'Email already registered')
  }

  console.log('✏️ Creating user in database...')

  // Create user in database (let the model handle password hashing via pre-save hook)
  try {
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password: password,
    })

    console.log('✅ User created successfully:', { id: user._id, email: user.email, name: user.name })

    // Generate JWT token
    const accessToken = generateAccessToken(user._id)

    // Get user without password
    const userResponse = await User.findById(user._id).select('-password')

    res.status(201).json(
      new ApiResponse(201, { user: userResponse, accessToken }, 'User registered successfully')
    )
  } catch (error) {
    console.error('❌ Error creating user:', error.message)
    if (error.code === 11000) {
      throw new ApiError(409, 'Email already exists')
    }
    throw error
  }
})

// Login user
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  // Validate input
  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required')
  }

  // Find user by email
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
  if (!user) {
    throw new ApiError(401, 'Invalid email or password')
  }

  // Compare password
  const isPasswordValid = await bcrypt.compare(password, user.password)
  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid email or password')
  }

  // Generate JWT token
  const accessToken = generateAccessToken(user._id)

  // Get user without password
  const userResponse = await User.findById(user._id).select('-password')

  res.status(200).json(
    new ApiResponse(200, { user: userResponse, accessToken }, 'Login successful')
  )
})


// Get current user
export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password')
  if (!user) {
    throw new ApiError(404, 'User not found')
  }
  res.status(200).json(new ApiResponse(200, user, 'User retrieved successfully'))
})

// Logout
export const logout = asyncHandler(async (req, res) => {
  res.status(200).json(new ApiResponse(200, {}, 'Logout successful'))
})
