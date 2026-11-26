import app from '../backend/app.js'
import connectDB from '../backend/config/db.js'
import ensureAdmin from '../backend/config/admin.js'

let adminChecked = false

const fail = (res, status, message) => {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify({ message }))
}

export default async function handler(req, res) {
  if (!process.env.JWT_SECRET) return fail(res, 500, 'Server is not set up: JWT_SECRET is missing')
  try {
    await connectDB()
  } catch (err) {
    console.error('MongoDB connection failed:', err.message)
    return fail(res, 503, 'Database is not reachable. Please try again later.')
  }
  if (!adminChecked && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    try {
      console.log(await ensureAdmin())
      adminChecked = true
    } catch (err) {
      console.error('Admin setup failed:', err.message)
    }
  }
  return app(req, res)
}
