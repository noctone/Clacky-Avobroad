import { useAuthStore } from '../../store/authStore'
import { Package, ShoppingCart, TrendingUp, Users, Award, FileCheck } from 'lucide-react'

const Dashboard = () => {
  const { user } = useAuthStore()

  const farmerStats = [
    { label: 'Total Produce', value: '24', icon: Package, color: 'primary' },
    { label: 'Certified', value: '18', icon: Award, color: 'success' },
    { label: 'Pending Sale', value: '6', icon: ShoppingCart, color: 'warning' },
    { label: 'Total Sales', value: '$12,450', icon: TrendingUp, color: 'info' },
  ]

  const buyerStats = [
    { label: 'Purchases', value: '15', icon: ShoppingCart, color: 'primary' },
    { label: 'In Transit', value: '3', icon: Package, color: 'warning' },
    { label: 'Delivered', value: '12', icon: Award, color: 'success' },
    { label: 'Total Spent', value: '$8,750', icon: TrendingUp, color: 'info' },
  ]

  const stats = user?.role === 'farmer' ? farmerStats : buyerStats

  const recentActivities = [
    { action: 'New produce listed', time: '2 hours ago', type: 'success' },
    { action: 'Quality certificate issued', time: '5 hours ago', type: 'info' },
    { action: 'Purchase confirmed', time: '1 day ago', type: 'success' },
    { action: 'Payment received', time: '2 days ago', type: 'success' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-text-secondary">
          Here's what's happening with your account today.
        </p>
      </div>

      {/* KYC Alert for Farmers */}
      {user?.role === 'farmer' && user?.kycStatus !== 'approved' && (
        <div className="card bg-gradient-to-r from-warning/10 to-primary/10 border-warning/30">
          <div className="flex items-start gap-4">
            <FileCheck className="w-6 h-6 text-warning flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-heading font-bold text-text-primary mb-1">
                Complete KYC Verification
              </h3>
              <p className="text-text-secondary mb-3">
                {user?.kycStatus === 'pending'
                  ? 'Your KYC is under review. We\'ll notify you once approved.'
                  : 'Verify your identity to start selling on the marketplace.'}
              </p>
              {user?.kycStatus !== 'pending' && (
                <a href="/farmer/kyc" className="btn-primary inline-flex">
                  Start Verification
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card-hover">
            <div className="flex items-start justify-between mb-4">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 flex items-center justify-center`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="text-3xl font-heading font-bold text-text-primary mb-1">
              {stat.value}
            </div>
            <div className="text-sm text-text-secondary">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-xl font-heading font-bold text-text-primary mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                <div className={`w-2 h-2 rounded-full bg-${activity.type}`}></div>
                <div className="flex-1">
                  <p className="text-text-primary font-medium">{activity.action}</p>
                  <p className="text-sm text-text-tertiary">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h2 className="text-xl font-heading font-bold text-text-primary mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {user?.role === 'farmer' ? (
              <>
                <a href="/farmer/produce/upload" className="btn-primary w-full">
                  Upload New Produce
                </a>
                <a href="/farmer/produce" className="btn-secondary w-full">
                  View My Produce
                </a>
                <a href="/marketplace" className="btn-outline w-full">
                  Browse Marketplace
                </a>
              </>
            ) : (
              <>
                <a href="/marketplace" className="btn-primary w-full">
                  Browse Marketplace
                </a>
                <a href="/buyer/purchases" className="btn-secondary w-full">
                  My Purchases
                </a>
                <a href="/insights" className="btn-outline w-full">
                  Market Insights
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="card">
        <h2 className="text-xl font-heading font-bold text-text-primary mb-4">
          Market Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-2xl font-heading font-bold text-text-primary mb-1">
              $2.45
            </div>
            <div className="text-sm text-text-secondary mb-2">
              Avg. Price per kg
            </div>
            <div className="text-xs text-success">↑ 12% from last week</div>
          </div>
          <div>
            <div className="text-2xl font-heading font-bold text-text-primary mb-1">
              1,234
            </div>
            <div className="text-sm text-text-secondary mb-2">
              Active Listings
            </div>
            <div className="text-xs text-success">↑ 8% from last week</div>
          </div>
          <div>
            <div className="text-2xl font-heading font-bold text-text-primary mb-1">
              856
            </div>
            <div className="text-sm text-text-secondary mb-2">
              Transactions Today
            </div>
            <div className="text-xs text-info">→ Stable</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
