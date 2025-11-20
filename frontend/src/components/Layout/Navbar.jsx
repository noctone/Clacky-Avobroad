import { Menu, Sun, Moon, Bell, User } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useAuthStore } from '../../store/authStore'
import { useNavigate } from 'react-router-dom'

const Navbar = ({ onMenuClick }) => {
  const [darkMode, setDarkMode] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-tertiary border-b border-border shadow-soft">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side */}
          <div className="flex items-center">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 rounded-lg hover:bg-bg-secondary text-text-primary"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center ml-2 lg:ml-0">
              <span className="text-2xl mr-2">🥑</span>
              <span className="text-xl font-heading font-bold text-accent">
                Avobroad
              </span>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-bg-secondary text-text-secondary"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notifications */}
            <button className="p-2 rounded-lg hover:bg-bg-secondary text-text-secondary relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-2 rounded-lg hover:bg-bg-secondary"
              >
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="hidden md:block text-left">
                  <div className="text-sm font-medium text-text-primary">
                    {user?.name || 'User'}
                  </div>
                  <div className="text-xs text-text-tertiary capitalize">
                    {user?.role || 'Guest'}
                  </div>
                </div>
              </button>

              {/* Dropdown Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-bg-tertiary rounded-lg shadow-medium border border-border py-1">
                  <div className="px-4 py-2 border-b border-border">
                    <div className="text-sm font-medium text-text-primary">{user?.name}</div>
                    <div className="text-xs text-text-tertiary">{user?.email}</div>
                  </div>
                  <button
                    onClick={() => {
                      navigate('/dashboard')
                      setShowProfileMenu(false)
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-bg-secondary"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-error hover:bg-bg-secondary"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
