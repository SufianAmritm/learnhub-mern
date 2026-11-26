import 'dotenv/config'
import mongoose from 'mongoose'
import connectDB from './config/db.js'
import ensureAdmin from './config/admin.js'

try {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first')
  await connectDB()
  console.log(await ensureAdmin())
} catch (err) {
  console.error('Could not create admin:', err.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
