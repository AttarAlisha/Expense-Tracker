import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API = 'http://localhost:5000/api/auth/login'

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState({ email: false, password: false })

  const redirectTo = useMemo(() => {
    const from = location.state?.from?.pathname
    return from || '/dashboard'
  }, [location.state])

  const validate = () => {
    const next = { email: '', password: '' }
    if (!email.trim()) next.email = 'Email is required'
    else if (!isValidEmail(email.trim())) next.email = 'Enter a valid email address'

    if (!password) next.password = 'Password is required'

    setFieldErrors(next)
    return !next.email && !next.password
  }

const handleSubmit = async (e) => {
  e.preventDefault()
  setFormError('')
  setTouched({ email: true, password: true })

  const ok = validate()
  if (!ok) return

  try {
    setLoading(true)
    const { data } = await axios.post(API, {
      email: email.trim(),
      password,
    })

    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    localStorage.setItem('role', data.user.role)

    // ✅ Role-based redirect
    if (data.user.role === "admin") {
      navigate("/admin", { replace: true })
    } else {
      navigate(redirectTo, { replace: true })
    }

  } catch (err) {
    setFormError(err.response?.data?.message || 'Login failed')
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          {/* <span className="auth-badge" aria-hidden="true">
            🔐 Secure Login
          </span> */}
          <h1>Welcome back</h1>
          <p className="subtle">Log in to access your dashboard.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="auth-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="auth-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, email: true }))
                validate()
              }}
              autoComplete="email"
            />
            {touched.email && fieldErrors.email && (
              <p className="auth-error">{fieldErrors.email}</p>
            )}
          </div>

              <div className="field">
                <label className="auth-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="auth-input"
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onBlur={() => {
                    setTouched((prev) => ({ ...prev, password: true }))
                    validate()
                  }}
                  autoComplete="current-password"
                />
                {touched.password && fieldErrors.password && (
                  <p className="auth-error">{fieldErrors.password}</p>
                )}
              </div>

              <div className="forgot-wrapper">
                <Link to="/forgot-password" className="forgot-link">
                  Forgot Password?
                </Link>
              </div>

          {formError && <p className="auth-error">{formError}</p>}

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? 'Logging in…' : 'Login'}
          </button>
        </form>

        <p className="auth-footer">
          Don’t have an account? <Link to="/signup">Create one</Link>
        </p>
      </div>
    </div>
  )
}

export default Login

