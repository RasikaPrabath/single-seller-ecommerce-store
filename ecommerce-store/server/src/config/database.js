import mongoose from 'mongoose'

/**
 * MongoDB Database Connection
 * Connects to MongoDB database using Mongoose
 */
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI
    
    if (!mongoURI) {
      throw new Error('MONGO_URI is not defined in .env file')
    }
    
    console.log('🔗 Attempting to connect to MongoDB Atlas...')
    console.log(`📍 Connection URI: ${mongoURI.split('@')[0]}@...`)

    const conn = await mongoose.connect(mongoURI, {
      serverSelectionTimeoutMS: 5000,
    })

    console.log(`✅ MongoDB connected successfully: ${conn.connection.host}`)
    console.log(`📊 Database: ${conn.connection.name}`)
    return conn
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`)
    console.log(`⚠️  Server running WITHOUT database connection`)
    // Don't exit - allow server to run without database
    return null
  }
}

export default connectDB
