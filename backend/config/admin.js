import User from '../models/User.js'

export default async function ensureAdmin() {
  const { ADMIN_NAME = 'Admin', ADMIN_EMAIL, ADMIN_PASSWORD } = process.env
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env first')
  const user = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() })
  if (!user) {
    await User.create({ name: ADMIN_NAME, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: 'admin' })
    return `Admin created: ${ADMIN_EMAIL}`
  }
  if (user.role !== 'admin') {
    user.role = 'admin'
    await user.save()
  }
  return `${ADMIN_EMAIL} is an admin`
}
