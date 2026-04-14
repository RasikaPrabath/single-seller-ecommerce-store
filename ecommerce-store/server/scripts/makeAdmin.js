#!/usr/bin/env node
/**
 * Make User Admin Script
 * Usage: node scripts/makeAdmin.js <email>
 * Example: node scripts/makeAdmin.js admin@example.com
 */

import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../src/models/User.js'

dotenv.config()

const email = process.argv[2]

if (!email) {
  console.error('❌ Please provide an email address')
  console.log('Usage: node scripts/makeAdmin.js <email>')
  process.exit(1)
}

const makeAdmin = async () => {
  try {
    // Connect to database
    console.log('📡 Connecting to database...')
    await mongoose.connect(process.env.MONGO_URI)

    // Find user
    console.log(`🔍 Finding user: ${email}`)
    const user = await User.findOne({ email: email.toLowerCase() })

    if (!user) {
      console.error(`❌ User not found: ${email}`)
      process.exit(1)
    }

    // Check if already admin
    if (user.role === 'admin') {
      console.log(`ℹ️  User ${email} is already an admin`)
      process.exit(0)
    }

    // Update to admin
    user.role = 'admin'
    await user.save()

    console.log(`✅ User ${email} is now an admin!`)
    console.log(`Role: ${user.role}`)
    console.log(`\nPlease log out and log back in to refresh your token.`)

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error.message)
    process.exit(1)
  }
}

makeAdmin()
