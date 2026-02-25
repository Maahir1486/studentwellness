import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Landing from './pages/Landing'
import Login from './pages/Login'
import StudentDashboard from './pages/StudentDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Resources from './pages/Resources'
import Programs from './pages/Programs'
import Support from './pages/Support'
import Footer from './components/Footer'

function App() {
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <div className="app">
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route 
          path="/student/*" 
          element={user?.role === 'student' ? <StudentDashboard user={user} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/admin/*" 
          element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} 
        />
        <Route path="/resources" element={<Resources />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/support" element={<Support />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
