import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api, { errorMessage } from '../services/api'
import { useAuth } from '../context/AuthContext'
import CourseForm from '../components/CourseForm'
import Loader from '../components/Loader'
import ErrorBox from '../components/ErrorBox'

export default function InstructorDashboard() {
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(null)

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      setCourses((await api.get('/courses/manage')).data)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const save = async (data) => {
    setNotice(null)
    try {
      if (editing) {
        const res = await api.put(`/courses/${editing._id}`, data)
        setCourses(courses.map((c) => (c._id === editing._id ? res.data : c)))
        setEditing(null)
        setNotice({ type: 'success', text: 'Course updated.' })
      } else {
        const res = await api.post('/courses', data)
        setCourses([res.data, ...courses])
        setNotice({ type: 'success', text: 'Course added.' })
      }
      return true
    } catch (err) {
      return errorMessage(err)
    }
  }

  const remove = async (course) => {
    if (!window.confirm(`Delete "${course.title}"? Students enrolled in it will lose access.`)) return
    setNotice(null)
    try {
      await api.delete(`/courses/${course._id}`)
      setCourses(courses.filter((c) => c._id !== course._id))
      if (editing?._id === course._id) setEditing(null)
      setNotice({ type: 'success', text: 'Course deleted.' })
    } catch (err) {
      setNotice({ type: 'danger', text: errorMessage(err) })
    }
  }

  return (
    <>
      <h1 className="mb-4">{user.role === 'admin' ? 'Manage all courses' : 'My teaching courses'}</h1>
      {notice && <div className={`alert alert-${notice.type} py-2`}>{notice.text}</div>}
      <CourseForm key={editing?._id || 'new'} initial={editing} onSubmit={save} onCancel={editing ? () => setEditing(null) : null} />
      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorBox message={error} onRetry={load} />
      ) : courses.length === 0 ? (
        <p className="text-muted">No courses yet. Add your first course above.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover bg-white shadow-sm align-middle">
            <thead className="table-light">
              <tr><th>Title</th><th>Category</th><th>Price</th><th>Lessons</th>{user.role === 'admin' && <th>Instructor</th>}<th>Actions</th></tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c._id}>
                  <td className="text-break-all"><Link to={`/courses/${c._id}`}>{c.title}</Link></td>
                  <td>{c.category}</td>
                  <td>${c.price}</td>
                  <td>{c.lessons.length}</td>
                  {user.role === 'admin' && <td>{c.instructor?.name}</td>}
                  <td className="text-nowrap">
                    <Link to={`/courses/${c._id}`} className="btn btn-sm btn-outline-success me-1">Lessons</Link>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => setEditing(c)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => remove(c)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
