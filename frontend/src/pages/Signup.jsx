import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const API = 'http://localhost:5000/api/auth/signup'

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const isStrongPassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(password)

function Signup() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
  })

  const validate = () => {
    const next = { name: '', email: '', password: '' }

    if (!name.trim()) next.name = 'Name is required'

    if (!email.trim()) next.email = 'Email is required'
    else if (!isValidEmail(email.trim())) next.email = 'Enter a valid email address'

    if (!password) next.password = 'Password is required'
    else if (!isStrongPassword(password)) {
      next.password =
        'Use 8+ chars with uppercase, lowercase, number, and special character'
    }

    setFieldErrors(next)
    return !next.name && !next.email && !next.password
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setTouched({ name: true, email: true, password: true })

    const ok = validate()
    if (!ok) return

    try {
      setLoading(true)
      const { data } = await axios.post(API, {
        name: name.trim(),
        email: email.trim(),
        password,
      })

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      localStorage.setItem('role', data.user.role)

      navigate('/dashboard', { replace: true })
    } catch (err) {
      setFormError(err.response?.data?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          {/* <span className="auth-badge" aria-hidden="true">
            ✨ New here?
          </span> */}
          <h1>Create account</h1>
          <p className="subtle">Sign up to start tracking your finances.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field">
            <label className="auth-label" htmlFor="name">
              Name
            </label>
            <input
              id="name"
              type="text"
              className="auth-input"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, name: true }))
                validate()
              }}
              autoComplete="name"
            />
            {touched.name && fieldErrors.name && (
              <p className="auth-error">{fieldErrors.name}</p>
            )}
          </div>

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
              placeholder="Strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => {
                setTouched((prev) => ({ ...prev, password: true }))
                validate()
              }}
              autoComplete="new-password"
            />
            {touched.password && fieldErrors.password && (
              <p className="auth-error">{fieldErrors.password}</p>
            )}
          </div>

          {formError && <p className="auth-error">{formError}</p>}

          <button className="auth-btn" type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Sign up'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Signup

