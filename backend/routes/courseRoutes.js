import { Router } from 'express'
import { getCourses, getManagedCourses, getCourse, createCourse, updateCourse, deleteCourse, addLesson, deleteLesson } from '../controllers/courseController.js'
import { protect, allow } from '../middleware/auth.js'

const router = Router()
const staff = [protect, allow('instructor', 'admin')]

router.get('/', getCourses)
router.get('/manage', ...staff, getManagedCourses)
router.get('/:id', getCourse)
router.post('/', ...staff, createCourse)
router.put('/:id', ...staff, updateCourse)
router.delete('/:id', ...staff, deleteCourse)
router.post('/:id/lessons', ...staff, addLesson)
router.delete('/:id/lessons/:lessonId', ...staff, deleteLesson)

export default router
