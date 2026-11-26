import AppNavbar from './components/AppNavbar'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <>
      <AppNavbar />
      <main className="container py-4">
        <AppRoutes />
      </main>
      <footer className="text-center text-muted py-3 border-top">© 2026 LearnHub</footer>
    </>
  )
}
