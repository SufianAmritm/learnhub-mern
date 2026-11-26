import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const sendUser = (res, status, user) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })
  res.status(status).json({ token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } })
}

export const register = async (req, res) => {
  const { name, email, password, role } = req.body || {}
  if (role && !['student', 'instructor'].includes(role)) return res.status(400).json({ message: 'Role must be student or instructor' })
  const user = await User.create({ name, email, password, role })
  sendUser(res, 201, user)
}

export const login = async (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required' })
  const user = await User.findOne({ email: String(email).toLowerCase().trim() }).select('+password')
  if (!user || !(await user.matchPassword(String(password)))) return res.status(401).json({ message: 'Wrong email or password' })
  sendUser(res, 200, user)
}

export const me = (req, res) => res.json({ _id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role })
