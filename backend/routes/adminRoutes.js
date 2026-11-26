import { Router } from 'express'
import { stats, getUsers, updateRole, deleteUser } from '../controllers/adminController.js'
import { protect, allow } from '../middleware/auth.js'

const router = Router()

router.use(protect, allow('admin'))
router.get('/stats', stats)
router.get('/users', getUsers)
router.put('/users/:id/role', updateRole)
router.delete('/users/:id', deleteUser)

export default router
