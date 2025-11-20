import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import { LogIn, Mail, Lock, AlertCircle } from 'lucide-react'

const Login = () => {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await login(formData.email, formData.password)

    if (result.success) {
      navigate('/dashboard')
    } else {
      setError(result.error)
    }
    setLoading(false)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-primary-900 dark:via-neutral-900 dark:to-secondary-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <span className="text-4xl">🥑</span>
            <span className="text-3xl font-heading font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
              Avobroad
            </span>
          </Link>
          <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
            Welcome Back
          </h1>
          <p className="text-text-secondary">
            Sign in to continue to your account
          </p>
        </div>

        {/* Login Form */}
        <div className="card">
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
              <p className="text-sm text-error">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="label">
                <Mail className="w-4 h-4 inline-block mr-1" />
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="label">
                <Lock className="w-4 h-4 inline-block mr-1" />
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-text-secondary">
              Don't have an account?{' '}
              <Link to="/register" className="text-accent hover:text-accent-hover font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Quick Demo Logins */}
        <div className="mt-6 card">
          <p className="text-sm text-text-secondary mb-3 font-medium">Quick Demo Access:</p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 bg-bg-secondary rounded">
              <div className="font-medium text-text-primary">Farmer</div>
              <div className="text-text-tertiary">farmer@demo.com</div>
            </div>
            <div className="p-2 bg-bg-secondary rounded">
              <div className="font-medium text-text-primary">Buyer</div>
              <div className="text-text-tertiary">buyer@demo.com</div>
            </div>
            <div className="p-2 bg-bg-secondary rounded">
              <div className="font-medium text-text-primary">Expert</div>
              <div className="text-text-tertiary">expert@demo.com</div>
            </div>
            <div className="p-2 bg-bg-secondary rounded">
              <div className="font-medium text-text-primary">Admin</div>
              <div className="text-text-tertiary">admin@demo.com</div>
            </div>
          </div>
          <p className="text-xs text-text-tertiary mt-2">Password: password123</p>
        </div>
      </div>
    </div>
  )
}

export default Login
