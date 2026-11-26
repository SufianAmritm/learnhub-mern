export const notFound = (req, res) => res.status(404).json({ message: 'Route not found' })

export const errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') return res.status(400).json({ message: Object.values(err.errors).map((e) => e.message).join(', ') })
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid id' })
  if (err.code === 11000) return res.status(409).json({ message: err.keyPattern?.email ? 'Email is already registered' : 'You are already enrolled in this course' })
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' })
  console.error(err)
  res.status(500).json({ message: 'Something went wrong on the server' })
}
