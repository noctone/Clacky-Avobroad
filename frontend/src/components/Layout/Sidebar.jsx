import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  ShoppingCart,
  Upload,
  Package,
  TrendingUp,
  MessageSquare,
  Shield,
  FileCheck,
  X,
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuthStore()

  const navItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      roles: ['farmer', 'buyer', 'expert', 'admin'],
    },
    {
      name: 'Marketplace',
      path: '/marketplace',
      icon: ShoppingCart,
      roles: ['farmer', 'buyer', 'expert', 'admin'],
    },
    {
      name: 'Upload Produce',
      path: '/farmer/produce/upload',
      icon: Upload,
      roles: ['farmer'],
    },
    {
      name: 'My Produce',
      path: '/farmer/produce',
      icon: Package,
      roles: ['farmer'],
    },
    {
      name: 'KYC Verification',
      path: '/farmer/kyc',
      icon: FileCheck,
      roles: ['farmer'],
    },
    {
      name: 'My Purchases',
      path: '/buyer/purchases',
      icon: ShoppingCart,
      roles: ['buyer'],
    },
    {
      name: 'Market Insights',
      path: '/insights',
      icon: TrendingUp,
      roles: ['farmer', 'buyer', 'expert', 'admin'],
    },
    {
      name: 'Forum',
      path: '/forum',
      icon: MessageSquare,
      roles: ['farmer', 'buyer', 'expert', 'admin'],
    },
    {
      name: 'Admin Panel',
      path: '/admin',
      icon: Shield,
      roles: ['admin'],
    },
  ]

  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(user?.role)
  )

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-neutral-900 bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-bg-tertiary border-r border-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Close button for mobile */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-bg-secondary lg:hidden"
        >
          <X className="w-5 h-5 text-text-secondary" />
        </button>

        <nav className="p-4 space-y-2">
          {filteredNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-accent text-white shadow-soft'
                    : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

export default Sidebar
