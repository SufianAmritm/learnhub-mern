import User from '../models/User.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'

export const stats = async (req, res) => {
  const [students, instructors, admins, courses, enrollments] = await Promise.all([
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'instructor' }),
    User.countDocuments({ role: 'admin' }),
    Course.countDocuments(),
    Enrollment.countDocuments(),
  ])
  res.json({ students, instructors, admins, courses, enrollments })
}

export const getUsers = async (req, res) => res.json(await User.find().sort('-createdAt'))

export const updateRole = async (req, res) => {
  const { role } = req.body || {}
  if (!['admin', 'instructor', 'student'].includes(role)) return res.status(400).json({ message: 'Invalid role' })
  if (req.user._id.equals(req.params.id)) return res.status(400).json({ message: 'You cannot change your own role' })
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true })
  user ? res.json(user) : res.status(404).json({ message: 'User not found' })
}

export const deleteUser = async (req, res) => {
  if (req.user._id.equals(req.params.id)) return res.status(400).json({ message: 'You cannot delete yourself' })
  const user = await User.findByIdAndDelete(req.params.id)
  if (!user) return res.status(404).json({ message: 'User not found' })
  const courses = await Course.find({ instructor: user._id }).distinct('_id')
  await Promise.all([
    Enrollment.deleteMany({ $or: [{ student: user._id }, { course: { $in: courses } }] }),
    Course.deleteMany({ instructor: user._id }),
  ])
  res.json({ message: 'User deleted' })
}
