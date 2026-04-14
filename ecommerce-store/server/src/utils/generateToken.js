import jwt from 'jsonwebtoken'

/**
 * Generate Access Token
 * Short-lived token for API authentication (15 minutes)
 */
export const generateAccessToken = (userId, role = 'customer') => {
  return jwt.sign(
    { _id: userId, role, type: 'access' },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '15m' }
  )
}

/**
 * Generate Refresh Token
 * Long-lived token for refreshing access token (7 days)
 */
export const generateRefreshToken = (userId, role = 'customer') => {
  return jwt.sign(
    { _id: userId, role, type: 'refresh' },
    process.env.JWT_REFRESH_SECRET || 'your-refresh-secret',
    { expiresIn: '7d' }
  )
}

/**
 * Generate Tokens
 * Returns both access and refresh tokens
 */
export const generateTokens = (userId, role = 'customer') => {
  const accessToken = generateAccessToken(userId, role)
  const refreshToken = generateRefreshToken(userId, role)
  return { accessToken, refreshToken }
}

/**
 * Verify Access Token
 */
export const verifyAccessToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
  } catch (error) {
    return null
  }
}

/**
 * Verify Refresh Token
 */
export const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_REFRESH_SECRET || 'your-refresh-secret')
  } catch (error) {
    return null
  }
}
