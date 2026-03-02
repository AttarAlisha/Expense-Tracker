// App.jsx
import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

import Signup from './pages/Signup'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'

import ForgotPassword from "./pages/ForgotPassword"
import ResetPassword from "./pages/ResetPassword"

import AdminDashboard from "./admin/AdminDashboard"
import AdminLogin from "./pages/AdminLogin"

function App() {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')

  return (
    <BrowserRouter>
      <Routes>

        {/* ROOT Redirect */}
        <Route
          path="/"
          element={
            <Navigate
              to={
                token
                  ? role === "admin"
                    ? "/admin"
                    : "/dashboard"
                  : "/login"
              }
              replace
            />
          }
        />

        {/* USER LOGIN */}
        <Route
          path="/login"
          element={
            token
              ? <Navigate to={role === "admin" ? "/admin" : "/dashboard"} replace />
              : <Login />
          }
        />

        {/* USER SIGNUP */}
        <Route
          path="/signup"
          element={
            token
              ? <Navigate to={role === "admin" ? "/admin" : "/dashboard"} replace />
              : <Signup />
          }
        />

        {/* ADMIN LOGIN */}
        <Route
          path="/admin-login"
          element={
            token
              ? <Navigate to={role === "admin" ? "/admin" : "/dashboard"} replace />
              : <AdminLogin />
          }
        />

        {/* PROTECTED USER DASHBOARD */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
         
        </Route>

        {/* PROTECTED ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* PASSWORD ROUTES */}
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* CATCH ALL */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App