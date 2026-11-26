import mongoose from 'mongoose'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'

export const enroll = async (req, res) => {
  const { courseId } = req.body || {}
  if (!courseId) return res.status(400).json({ message: 'courseId is required' })
  if (!mongoose.isValidObjectId(courseId)) return res.status(400).json({ message: 'Invalid id' })
  if (!(await Course.exists({ _id: courseId }))) return res.status(404).json({ message: 'Course not found' })
  const enrollment = await Enrollment.create({ student: req.user._id, course: courseId })
  res.status(201).json(enrollment)
}

export const myCourses = async (req, res) => {
  const list = await Enrollment.find({ student: req.user._id })
    .populate({ path: 'course', populate: { path: 'instructor', select: 'name' } })
    .sort('-createdAt')
  res.json(list.filter((e) => e.course))
}

export const updateProgress = async (req, res) => {
  const progress = Number(req.body?.progress)
  if (req.body?.progress === undefined || Number.isNaN(progress) || progress < 0 || progress > 100) return res.status(400).json({ message: 'Progress must be between 0 and 100' })
  const enrollment = await Enrollment.findOneAndUpdate({ _id: req.params.id, student: req.user._id }, { progress }, { new: true })
  enrollment ? res.json(enrollment) : res.status(404).json({ message: 'Enrollment not found' })
}
