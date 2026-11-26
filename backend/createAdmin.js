import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from './config/db.js'
import User from './models/User.js'

const { ADMIN_NAME = 'Admin', ADMIN_EMAIL, ADMIN_PASSWORD } = process.env

try {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first')
  await connectDB()
  const user = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() })
  if (user) {
    user.role = 'admin'
    await user.save()
    console.log(`${ADMIN_EMAIL} is now an admin`)
  } else {
    await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' })
    console.log(`Admin created: ${ADMIN_EMAIL}`)
  }
} catch (err) {
  console.error('Could not create admin:', err.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
