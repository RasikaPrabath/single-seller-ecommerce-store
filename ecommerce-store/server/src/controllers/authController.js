import asyncHandler from '../utils/asyncHandler.js'
import ApiResponse from '../utils/ApiResponse.js'
import ApiError from '../utils/ApiError.js'
import User from '../models/User.js'
import { generateTokens } from '../utils/generateToken.js'

/**
 * Auth Controller
 * Handles comprehensive user authentication operations with JWT and refresh tokens
 */

/**
 * Register User
 * Creates a new user account with email and password
 * Returns access token and sets refresh token in httpOnly cookie
 */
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

  try {
    // Create user in database (password is hashed via pre-save middleware)
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password: password,
    })

    console.log('✅ User created successfully:', { id: user._id, email: user.email })

    // Generate tokens
    const { accessToken, refreshToken } = generateTokens(user._id, user.role)

    // Store refresh token in database
    user.addRefreshToken(refreshToken)
    await user.save()

    // Set refresh token in httpOnly cookie (secure & not accessible by JavaScript)
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // HTTPS only in production
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })

    // Get user without password and tokens
    const userResponse = await User.findById(user._id).select('-password -refreshTokens')

    res.status(201).json(
      new ApiResponse(201, { user: userResponse, accessToken, refreshToken }, 'User registered successfully')
    )
  } catch (error) {
    console.error('❌ Error creating user:', error.message)
    if (error.code === 11000) {
      throw new ApiError(409, 'Email already exists')
    }
    throw error
  }
})

/**
 * Login User
 * Authenticates user with email and password
 * Returns access token and sets refresh token in httpOnly cookie
 */
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  console.log('🔑 Login attempt:', { email })

  // Validate input
  if (!email || !password) {
    throw new ApiError(400, 'Email and password are required')
  }

  // Find user by email and explicitly select password
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
  if (!user) {
    console.log('❌ User not found:', email)
    throw new ApiError(401, 'Invalid email or password')
  }

  // Compare passwords using model method
  const isPasswordValid = await user.comparePassword(password)
  if (!isPasswordValid) {
    console.log('❌ Invalid password for user:', email)
    throw new ApiError(401, 'Invalid email or password')
  }

  console.log('✅ Password valid, generating tokens...')

  // Generate new tokens
  const { accessToken, refreshToken } = generateTokens(user._id, user.role)

  // Store refresh token in database
  user.addRefreshToken(refreshToken)
  await user.save()

  // Set refresh token in httpOnly cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  })

  // Get user without password and tokens
  const userResponse = await User.findById(user._id).select('-password -refreshTokens')

  res.status(200).json(
    new ApiResponse(200, { user: userResponse, accessToken, refreshToken }, 'Login successful')
  )
})

/**
 * Refresh Access Token
 * Issues a new access token using the refresh token from cookie
 * Also rotates the refresh token for better security
 */
export const refreshAccessToken = asyncHandler(async (req, res) => {
  console.log('🔄 Refresh token request...')

  // Get refresh token from cookies or request body (for localStorage-based clients)
  let refreshToken = req.cookies?.refreshToken || req.body?.refreshToken

  if (!refreshToken) {
    throw new ApiError(401, 'Refresh token not found')
  }

  // Find user with this refresh token
  const user = await User.findOne({ 'refreshTokens.token': refreshToken })
  if (!user) {
    console.log('❌ Invalid refresh token')
    throw new ApiError(401, 'Invalid or expired refresh token')
  }

  console.log('✅ Valid refresh token found, generating new access token...')

  // Generate new tokens (token rotation)
  const { accessToken: newAccessToken, refreshToken: newRefreshToken } = generateTokens(user._id, user.role)

  // Replace old refresh token with new one (rotation)
  user.removeRefreshToken(refreshToken)
  user.addRefreshToken(newRefreshToken)
  await user.save()

  // Set new refresh token in httpOnly cookie if cookies are supported
  res.cookie('refreshToken', newRefreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  })

  res.status(200).json(new ApiResponse(200, { accessToken: newAccessToken }, 'Token refreshed'))
})

/**
 * Get Current User
 * Returns the authenticated user's profile information
 */
export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password -refreshTokens')
  if (!user) {
    throw new ApiError(404, 'User not found')
  }
  res.status(200).json(new ApiResponse(200, user, 'User retrieved successfully'))
})

/**
 * Logout User
 * Clears the refresh token for the current session
 * Other sessions remain active
 */
export const logout = asyncHandler(async (req, res) => {
  const { refreshToken } = req.cookies
  const userId = req.user._id

  console.log('🚪 Logout request for user:', userId)

  // Remove refresh token from database (invalidate the token)
  if (refreshToken) {
    const user = await User.findById(userId)
    if (user) {
      user.removeRefreshToken(refreshToken)
      await user.save()
      console.log('✅ Refresh token removed from database')
    }
  }

  // Clear refresh token cookie
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  })

  res.status(200).json(new ApiResponse(200, {}, 'Logout successful'))
})

/**
 * Logout From All Devices
 * Clears all refresh tokens for the user
 * This invalidates all active sessions
 */
export const logoutAll = asyncHandler(async (req, res) => {
  const userId = req.user._id

  console.log('🚪 Logout all devices for user:', userId)

  // Clear all refresh tokens from database
  const user = await User.findById(userId)
  if (user) {
    user.clearRefreshTokens()
    await user.save()
    console.log('✅ All refresh tokens cleared')
  }

  // Clear refresh token cookie
  res.clearCookie('refreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
  })

  res.status(200).json(new ApiResponse(200, {}, 'Logged out from all devices successfully'))
})
