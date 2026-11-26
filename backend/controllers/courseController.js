import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'

const fields = ({ title, description, category, price }) => ({ title, description, category, price })
const escapeRegex = (text) => String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const findOwnCourse = async (req, res) => {
  const course = await Course.findById(req.params.id)
  if (!course) {
    res.status(404).json({ message: 'Course not found' })
    return null
  }
  if (req.user.role !== 'admin' && !course.instructor.equals(req.user._id)) {
    res.status(403).json({ message: 'You can only change your own courses' })
    return null
  }
  return course
}

export const getCourses = async (req, res) => {
  const filter = {}
  if (req.query.search) filter.title = { $regex: escapeRegex(req.query.search), $options: 'i' }
  if (req.query.category) filter.category = String(req.query.category)
  res.json(await Course.find(filter).populate('instructor', 'name').sort('-createdAt'))
}

export const getManagedCourses = async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { instructor: req.user._id }
  res.json(await Course.find(filter).populate('instructor', 'name').sort('-createdAt'))
}

export const getCourse = async (req, res) => {
  const course = await Course.findById(req.params.id).populate('instructor', 'name email')
  course ? res.json(course) : res.status(404).json({ message: 'Course not found' })
}

export const createCourse = async (req, res) => {
  const course = await Course.create({ ...fields(req.body || {}), instructor: req.user._id })
  res.status(201).json(await course.populate('instructor', 'name'))
}

export const updateCourse = async (req, res) => {
  const course = await findOwnCourse(req, res)
  if (!course) return
  Object.entries(fields(req.body || {})).forEach(([key, value]) => {
    if (value !== undefined) course[key] = value
  })
  await course.save()
  res.json(await course.populate('instructor', 'name'))
}

export const deleteCourse = async (req, res) => {
  const course = await findOwnCourse(req, res)
  if (!course) return
  await Enrollment.deleteMany({ course: course._id })
  await course.deleteOne()
  res.json({ message: 'Course deleted' })
}

export const addLesson = async (req, res) => {
  const course = await findOwnCourse(req, res)
  if (!course) return
  const { title, content, videoUrl } = req.body || {}
  course.lessons.push({ title, content, videoUrl })
  await course.save()
  res.status(201).json(await course.populate('instructor', 'name email'))
}

export const deleteLesson = async (req, res) => {
  const course = await findOwnCourse(req, res)
  if (!course) return
  const lesson = course.lessons.id(req.params.lessonId)
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' })
  lesson.deleteOne()
  await course.save()
  res.json(await course.populate('instructor', 'name email'))
}
