import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api, { errorMessage } from '../services/api'
import Loader from '../components/Loader'
import ErrorBox from '../components/ErrorBox'

export default function StudentDashboard() {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      setEnrollments((await api.get('/my-courses')).data)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const updateProgress = async (id, progress) => {
    setNotice('')
    const previous = enrollments
    setEnrollments(enrollments.map((e) => (e._id === id ? { ...e, progress } : e)))
    try {
      await api.put(`/my-courses/${id}`, { progress })
    } catch (err) {
      setEnrollments(previous)
      setNotice(errorMessage(err))
    }
  }

  if (loading) return <Loader />
  if (error) return <ErrorBox message={error} onRetry={load} />

  return (
    <>
      <h1 className="mb-4">My courses</h1>
      {notice && <ErrorBox message={notice} />}
      {enrollments.length === 0 ? (
        <div className="alert alert-info">
          You have not enrolled in any course yet. <Link to="/courses">Browse courses</Link>
        </div>
      ) : (
        <div className="row g-4">
          {enrollments.map((e) => (
            <div className="col-md-6 col-lg-4" key={e._id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <h5 className="text-break-all">{e.course.title}</h5>
                  <p className="small text-muted">By {e.course.instructor?.name || 'Unknown'}</p>
                  <div className="progress mb-2" role="progressbar" aria-valuenow={e.progress} aria-valuemin="0" aria-valuemax="100">
                    <div className={`progress-bar ${e.progress === 100 ? 'bg-success' : ''}`} style={{ width: `${e.progress}%` }}>{e.progress}%</div>
                  </div>
                  <div className="d-flex gap-2 mt-auto flex-wrap">
                    <button className="btn btn-sm btn-outline-secondary" disabled={e.progress === 0} onClick={() => updateProgress(e._id, Math.max(0, e.progress - 10))}>-10%</button>
                    <button className="btn btn-sm btn-outline-primary" disabled={e.progress === 100} onClick={() => updateProgress(e._id, Math.min(100, e.progress + 10))}>+10%</button>
                    <Link to={`/courses/${e.course._id}`} className="btn btn-sm btn-primary ms-auto">Open</Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
