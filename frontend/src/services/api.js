import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 15000 })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem('token')) window.dispatchEvent(new Event('auth:expired'))
    return Promise.reject(err)
  }
)

export const errorMessage = (err) => {
  if (err.response?.data?.message) return err.response.data.message
  if (err.code === 'ECONNABORTED') return 'The server took too long to answer. Please try again.'
  if (!err.response) return 'Cannot reach the server. Check your connection and try again.'
  return 'Something went wrong. Please try again.'
}

export default api
