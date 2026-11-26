import { Router } from 'express'
import { enroll, myCourses, updateProgress } from '../controllers/enrollmentController.js'
import { protect, allow } from '../middleware/auth.js'

const router = Router()
const student = [protect, allow('student')]

router.post('/enroll', ...student, enroll)
router.get('/my-courses', ...student, myCourses)
router.put('/my-courses/:id', ...student, updateProgress)

export default router
