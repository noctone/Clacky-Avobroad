import { Users, FileCheck, Package, AlertTriangle, TrendingUp, CheckCircle, XCircle } from 'lucide-react'

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Users', value: '1,234', icon: Users, change: '+12%' },
    { label: 'Pending KYC', value: '23', icon: FileCheck, change: '-5%' },
    { label: 'Active Listings', value: '456', icon: Package, change: '+18%' },
    { label: 'Flagged Items', value: '7', icon: AlertTriangle, change: '-2' },
  ]

  const pendingKYC = [
    { id: 1, name: 'John Farmer', email: 'john@email.com', submitted: '2024-01-18' },
    { id: 2, name: 'Jane Smith', email: 'jane@email.com', submitted: '2024-01-17' },
  ]

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
          Admin Dashboard
        </h1>
        <p className="text-text-secondary">
          Platform oversight and management
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-text-primary">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            </div>
            <div className="text-xs text-success">{stat.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-heading font-bold text-text-primary">
              Pending KYC Approvals
            </h2>
            <span className="badge badge-warning">{pendingKYC.length}</span>
          </div>
          <div className="space-y-3">
            {pendingKYC.map((kyc) => (
              <div key={kyc.id} className="p-4 bg-bg-secondary rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="font-medium text-text-primary">{kyc.name}</div>
                    <div className="text-sm text-text-secondary">{kyc.email}</div>
                    <div className="text-xs text-text-tertiary mt-1">
                      Submitted: {kyc.submitted}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-primary flex-1 text-sm flex items-center justify-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                  <button className="btn-secondary text-error text-sm flex items-center justify-center gap-1">
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-heading font-bold text-text-primary mb-4">
            Platform Analytics
          </h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-secondary">Farmers</span>
                <span className="font-medium text-text-primary">456 (37%)</span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div className="bg-primary-500 h-2 rounded-full" style={{ width: '37%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-secondary">Buyers</span>
                <span className="font-medium text-text-primary">678 (55%)</span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div className="bg-info h-2 rounded-full" style={{ width: '55%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-text-secondary">Experts</span>
                <span className="font-medium text-text-primary">100 (8%)</span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: '8%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
