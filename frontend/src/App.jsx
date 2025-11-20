import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'

// Layout
import Layout from './components/Layout/Layout'

// Pages
import LandingPage from './pages/LandingPage'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Dashboard from './pages/Dashboard/Dashboard'
import ProduceUpload from './pages/Farmer/ProduceUpload'
import ProduceList from './pages/Farmer/ProduceList'
import Marketplace from './pages/Marketplace/Marketplace'
import ProduceDetail from './pages/Marketplace/ProduceDetail'
import MyPurchases from './pages/Buyer/MyPurchases'
import MarketInsights from './pages/Insights/MarketInsights'
import Forum from './pages/Forum/Forum'
import AdminDashboard from './pages/Admin/AdminDashboard'
import KYCSubmit from './pages/Farmer/KYCSubmit'

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout>
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  
                  {/* Farmer Routes */}
                  <Route
                    path="/farmer/produce/upload"
                    element={
                      <ProtectedRoute allowedRoles={['farmer']}>
                        <ProduceUpload />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/farmer/produce"
                    element={
                      <ProtectedRoute allowedRoles={['farmer']}>
                        <ProduceList />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/farmer/kyc"
                    element={
                      <ProtectedRoute allowedRoles={['farmer']}>
                        <KYCSubmit />
                      </ProtectedRoute>
                    }
                  />

                  {/* Marketplace Routes */}
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="/marketplace/:id" element={<ProduceDetail />} />

                  {/* Buyer Routes */}
                  <Route
                    path="/buyer/purchases"
                    element={
                      <ProtectedRoute allowedRoles={['buyer']}>
                        <MyPurchases />
                      </ProtectedRoute>
                    }
                  />

                  {/* Market Insights */}
                  <Route path="/insights" element={<MarketInsights />} />

                  {/* Forum */}
                  <Route path="/forum" element={<Forum />} />

                  {/* Admin Routes */}
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
