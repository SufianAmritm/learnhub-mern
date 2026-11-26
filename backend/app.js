import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import authRoutes from './routes/authRoutes.js'
import courseRoutes from './routes/courseRoutes.js'
import enrollmentRoutes from './routes/enrollmentRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import { notFound, errorHandler } from './middleware/error.js'
import connectDB from './config/db.js'
import ensureAdmin from './config/admin.js'

const app = express()
const clientDist = path.join(path.dirname(fileURLToPath(import.meta.url)), '../frontend/dist')
let adminChecked = false

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.use('/api', async (req, res, next) => {
  if (!process.env.JWT_SECRET) return res.status(500).json({ message: 'Server is not set up: JWT_SECRET is missing' })
  try {
    await connectDB()
  } catch (err) {
    console.error('MongoDB connection failed:', err.message)
    return res.status(503).json({ message: 'Database is not reachable. Please try again later.' })
  }
  if (!adminChecked && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    try {
      console.log(await ensureAdmin())
      adminChecked = true
    } catch (err) {
      console.error('Admin setup failed:', err.message)
    }
  }
  next()
})

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api', authRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api', enrollmentRoutes)
app.use('/api', notFound)

if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist))
  app.get('/{*splat}', (req, res) => res.sendFile(path.join(clientDist, 'index.html')))
}

app.use(notFound)
app.use(errorHandler)

export default app
