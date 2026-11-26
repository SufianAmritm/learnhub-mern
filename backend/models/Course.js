import mongoose from 'mongoose'

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Lesson title is required'], trim: true },
  content: { type: String, trim: true },
  videoUrl: { type: String, trim: true },
})

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'], trim: true },
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    lessons: [lessonSchema],
  },
  { timestamps: true }
)

export default mongoose.model('Course', courseSchema)
