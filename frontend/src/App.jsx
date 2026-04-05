import { useContext } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthContext } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import './App.css'
import Room from "./pages/Room";

function App() {
  const context = useContext(AuthContext)

  // Safety check: If context is undefined, the Provider isn't reaching here
  if (!context) {
    return <div>Loading Auth...</div>
  }

  const { user, loading } = context
  if (loading) {
    return <div>Loading...</div>
  }
  return (
  
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={!user ? <Login /> : <Navigate to="/" />} 
        />
        <Route 
          path="/register" 
          element={!user ? <Register /> : <Navigate to="/" />} 
        />
        <Route 
          path="/" 
          element={user ? <Dashboard /> : <Navigate to="/login" />} 
        />
        <Route 
        path="/room/:roomId" 
        element={user ? <Room /> : <Navigate to="/login" />} 
        />

      </Routes>
    </Router>
  )
}

export default App