import dotenv from 'dotenv'
import app from './src/app.js'
import connectDB from './src/config/database.js'

// Load environment variables
dotenv.config()

const PORT = process.env.PORT || 5000

// Start server with database connection
const startServer = async () => {
  try {
    // Connect to database
    await connectDB()
    
    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`)
    })

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err) => {
      console.error('❌ Unhandled Rejection:', err)
      server.close(() => process.exit(1))
    })

    // Handle uncaught exceptions
    process.on('uncaughtException', (err) => {
      console.error('❌ Uncaught Exception:', err)
      process.exit(1)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
