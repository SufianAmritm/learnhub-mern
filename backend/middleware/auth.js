import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const protect = async (req, res, next) => {
  const header = req.headers.authorization || ''
  if (!header.startsWith('Bearer ')) return res.status(401).json({ message: 'Please log in first' })
  let id
  try {
    id = jwt.verify(header.slice(7), process.env.JWT_SECRET).id
  } catch {
    return res.status(401).json({ message: 'Session expired, please log in again' })
  }
  req.user = await User.findById(id)
  if (!req.user) return res.status(401).json({ message: 'User no longer exists' })
  next()
}

export const allow = (...roles) => (req, res, next) =>
  roles.includes(req.user.role) ? next() : res.status(403).json({ message: 'You do not have permission to do this' })
