import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import CourseCard from '../components/CourseCard'
import { useAuth } from '../context/AuthContext'

export default function Home() {
  const { user } = useAuth()
  const [courses, setCourses] = useState([])

  useEffect(() => {
    api.get('/courses').then((res) => setCourses(res.data.slice(0, 3))).catch(() => setCourses([]))
  }, [])

  return (
    <>
      <section className="hero rounded-4 p-4 p-md-5 mb-5 text-center">
        <h1 className="display-5 fw-bold">Learn new skills with LearnHub</h1>
        <p className="lead">Browse courses, enroll in one click and track your progress.</p>
        <div className="d-flex gap-2 justify-content-center flex-wrap">
          <Link to="/courses" className="btn btn-light btn-lg">Browse courses</Link>
          {!user && <Link to="/register" className="btn btn-outline-light btn-lg">Join for free</Link>}
        </div>
      </section>

      <div className="row g-4 mb-5 text-center">
        <div className="col-md-4"><h4>🎓 Students</h4><p className="text-muted">Enroll in courses and track your progress.</p></div>
        <div className="col-md-4"><h4>🧑‍🏫 Instructors</h4><p className="text-muted">Create courses and add lessons.</p></div>
        <div className="col-md-4"><h4>🛡️ Admins</h4><p className="text-muted">Manage users, courses and view analytics.</p></div>
      </div>

      {courses.length > 0 && (
        <>
          <h2 className="mb-3">Latest courses</h2>
          <div className="row g-4">
            {courses.map((c) => <div className="col-sm-6 col-lg-4" key={c._id}><CourseCard course={c} /></div>)}
          </div>
        </>
      )}
    </>
  )
}
