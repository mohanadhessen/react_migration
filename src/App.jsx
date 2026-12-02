import './App.css'
import { Route, Routes } from 'react-router'
import NotFoundPage from './pages/not-found-page/NotFoundPage'
import AdminRouter from './routes/admin-router/AdminRouter'
import { Toaster } from './components/ui/toast'

function App() {
  return (
    <>
      <Routes>
        <Route path="/admin/*" element={<AdminRouter />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toaster />
    </>
  )
}

export default App
