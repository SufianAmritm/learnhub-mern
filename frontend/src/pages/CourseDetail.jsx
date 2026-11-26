import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api, { errorMessage } from '../services/api'
import { useAuth } from '../context/AuthContext'
import Loader from '../components/Loader'
import ErrorBox from '../components/ErrorBox'

export default function CourseDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const [course, setCourse] = useState(null)
  const [enrolled, setEnrolled] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(null)
  const [busy, setBusy] = useState(false)
  const [lesson, setLesson] = useState({ title: '', content: '', videoUrl: '' })

  const isOwner = user && course && (user.role === 'admin' || course.instructor?._id === user._id)
  const canSeeLessons = isOwner || enrolled

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      setCourse((await api.get(`/courses/${id}`)).data)
      if (user?.role === 'student') {
        const mine = (await api.get('/my-courses')).data
        setEnrolled(mine.some((e) => e.course._id === id))
      }
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [id, user?._id])

  const enroll = async () => {
    setBusy(true)
    setNotice(null)
    try {
      await api.post('/enroll', { courseId: id })
      setEnrolled(true)
      setNotice({ type: 'success', text: 'You are now enrolled. See it in your dashboard.' })
    } catch (err) {
      setNotice({ type: 'danger', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  const addLesson = async (e) => {
    e.preventDefault()
    if (!lesson.title.trim()) return setNotice({ type: 'danger', text: 'Lesson title is required.' })
    setBusy(true)
    setNotice(null)
    try {
      setCourse((await api.post(`/courses/${id}/lessons`, lesson)).data)
      setLesson({ title: '', content: '', videoUrl: '' })
      setNotice({ type: 'success', text: 'Lesson added.' })
    } catch (err) {
      setNotice({ type: 'danger', text: errorMessage(err) })
    } finally {
      setBusy(false)
    }
  }

  const removeLesson = async (lessonId) => {
    if (!window.confirm('Delete this lesson?')) return
    setNotice(null)
    try {
      setCourse((await api.delete(`/courses/${id}/lessons/${lessonId}`)).data)
    } catch (err) {
      setNotice({ type: 'danger', text: errorMessage(err) })
    }
  }

  if (loading) return <Loader />
  if (error) return <ErrorBox message={error} onRetry={load} />

  return (
    <div className="row g-4">
      <div className="col-lg-8">
        <span className="badge bg-secondary mb-2">{course.category}</span>
        <h1 className="text-break-all">{course.title}</h1>
        <p className="text-muted">By {course.instructor?.name || 'Unknown'}</p>
        <p className="text-break-all" style={{ whiteSpace: 'pre-line' }}>{course.description}</p>

        <h4 className="mt-4">Lessons ({course.lessons.length})</h4>
        {course.lessons.length === 0 ? (
          <p className="text-muted">No lessons yet.</p>
        ) : (
          <ul className="list-group mb-3">
            {course.lessons.map((l, i) => (
              <li className="list-group-item" key={l._id}>
                <div className="d-flex justify-content-between gap-2">
                  <strong className="text-break-all">{i + 1}. {l.title}</strong>
                  {isOwner && <button className="btn btn-sm btn-outline-danger" onClick={() => removeLesson(l._id)}>Delete</button>}
                </div>
                {canSeeLessons ? (
                  <>
                    {l.content && <p className="mb-1 small text-break-all">{l.content}</p>}
                    {l.videoUrl && <a href={l.videoUrl} target="_blank" rel="noreferrer" className="small text-break-all">Watch video</a>}
                  </>
                ) : (
                  <p className="mb-0 small text-muted">🔒 Enroll to see this lesson</p>
                )}
              </li>
            ))}
          </ul>
        )}

        {isOwner && (
          <form onSubmit={addLesson} className="card card-body shadow-sm">
            <h5>Add a lesson</h5>
            <input className="form-control mb-2" placeholder="Lesson title" value={lesson.title} onChange={(e) => setLesson({ ...lesson, title: e.target.value })} />
            <textarea className="form-control mb-2" rows="2" placeholder="Lesson content" value={lesson.content} onChange={(e) => setLesson({ ...lesson, content: e.target.value })} />
            <input className="form-control mb-2" type="url" placeholder="Video link (optional)" value={lesson.videoUrl} onChange={(e) => setLesson({ ...lesson, videoUrl: e.target.value })} />
            <button className="btn btn-success align-self-start" disabled={busy}>{busy ? 'Saving...' : 'Add lesson'}</button>
          </form>
        )}
      </div>

      <div className="col-lg-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3>{course.price === 0 ? 'Free' : `$${course.price}`}</h3>
            {notice && <div className={`alert alert-${notice.type} py-2`}>{notice.text}</div>}
            {!user ? (
              <Link to="/login" state={{ from: `/courses/${id}` }} className="btn btn-primary w-100">Log in to enroll</Link>
            ) : user.role === 'student' ? (
              enrolled ? (
                <Link to="/dashboard/student" className="btn btn-success w-100">✓ Enrolled - go to my courses</Link>
              ) : (
                <button className="btn btn-primary w-100" onClick={enroll} disabled={busy}>{busy ? 'Enrolling...' : 'Enroll now'}</button>
              )
            ) : isOwner ? (
              <Link to="/dashboard/instructor" className="btn btn-outline-primary w-100">Manage courses</Link>
            ) : (
              <p className="text-muted mb-0 small">Only students can enroll in courses.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
