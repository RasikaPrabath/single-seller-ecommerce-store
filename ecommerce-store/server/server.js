import dotenv from 'dotenv'
import app from './src/app.js'
import connectDB from './src/config/database.js'

// Load environment variables
dotenv.config()

// Get PORT from environment variables or use 5001 as default
const PORT = process.env.PORT || 5001

// Track server instance to prevent double startup
let server = null

/**
 * Start Server
 * Connects to database and starts Express server
 * Guard: prevents multiple invocations
 */
const startServer = async () => {
  // Guard against double startup
  if (server) {
    console.warn('⚠️ Server already running, skipping startup')
    return
  }

  try {
    await connectDB()

    console.log(`⏳ Starting server on port ${PORT}...`)
    
    server = app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`)
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
    })

    // Handle server errors
    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`❌ Port ${PORT} is already in use`)
        process.exit(1)
      } else {
        console.error('❌ Server error:', error)
        process.exit(1)
      }
    })

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      console.error('❌ Unhandled Rejection:', err)
      if (server) {
        server.close(() => process.exit(1))
      } else {
        process.exit(1)
      }
    })

    // Handle uncaught exceptions
    process.on('uncaughtException', (err) => {
      console.error('❌ Uncaught Exception:', err)
      if (server) {
        server.close(() => process.exit(1))
      } else {
        process.exit(1)
      }
    })

    // Graceful shutdown on SIGTERM
    process.on('SIGTERM', () => {
      console.log('📴 SIGTERM signal received: closing HTTP server')
      if (server) {
        server.close(() => {
          console.log('HTTP server closed')
          process.exit(0)
        })
      }
    })

    // Graceful shutdown on SIGINT (Ctrl+C)
    process.on('SIGINT', () => {
      console.log('📴 SIGINT signal received: closing HTTP server')
      if (server) {
        server.close(() => {
          console.log('HTTP server closed')
          process.exit(0)
        })
      }
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error.message)
    process.exit(1)
  }
}

// Start server immediately when this module is run as the main entry point
startServer()

export default startServer
