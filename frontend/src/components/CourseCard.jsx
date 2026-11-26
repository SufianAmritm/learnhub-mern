import { Link } from 'react-router-dom'

export default function CourseCard({ course }) {
  return (
    <div className="card h-100 shadow-sm course-card">
      <div className="card-body d-flex flex-column">
        <span className="badge bg-secondary align-self-start mb-2">{course.category}</span>
        <h5 className="card-title text-break-all">{course.title}</h5>
        <p className="card-text text-muted small flex-grow-1 text-break-all">
          {course.description.length > 100 ? course.description.slice(0, 100) + '...' : course.description}
        </p>
        <p className="small mb-2">By {course.instructor?.name || 'Unknown'}</p>
        <div className="d-flex justify-content-between align-items-center">
          <strong>{course.price === 0 ? 'Free' : `$${course.price}`}</strong>
          <Link to={`/courses/${course._id}`} className="btn btn-primary btn-sm">View</Link>
        </div>
      </div>
    </div>
  )
}
