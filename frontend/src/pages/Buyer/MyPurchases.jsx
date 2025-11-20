import { Package, Clock, CheckCircle, Star } from 'lucide-react'

const MyPurchases = () => {
  const purchases = [
    { id: 1, name: 'Hass Avocado', quantity: 50, total: 137.5, status: 'delivered', date: '2024-01-15' },
    { id: 2, name: 'Fuerte Avocado', quantity: 30, total: 75, status: 'in_transit', date: '2024-01-18' },
  ]

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: 'badge-warning', icon: Clock, text: 'Pending' },
      in_transit: { class: 'badge-info', icon: Package, text: 'In Transit' },
      delivered: { class: 'badge-success', icon: CheckCircle, text: 'Delivered' },
    }
    return badges[status] || badges.pending
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
          My Purchases
        </h1>
        <p className="text-text-secondary">Track your orders and rate farmers</p>
      </div>

      <div className="space-y-4">
        {purchases.map((purchase) => {
          const statusInfo = getStatusBadge(purchase.status)
          return (
            <div key={purchase.id} className="card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-bold text-text-primary mb-1">
                    {purchase.name}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {purchase.quantity} kg • ${purchase.total.toFixed(2)}
                  </p>
                  <p className="text-text-tertiary text-xs mt-1">
                    Ordered: {purchase.date}
                  </p>
                </div>
                <span className={`badge ${statusInfo.class} flex items-center gap-1`}>
                  <statusInfo.icon className="w-3 h-3" />
                  {statusInfo.text}
                </span>
              </div>
              {purchase.status === 'delivered' && (
                <div className="flex gap-2">
                  <button className="btn-primary flex-1 text-sm flex items-center justify-center gap-1">
                    <Star className="w-4 h-4" />
                    Rate Farmer
                  </button>
                  <button className="btn-secondary">View Certificate</button>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MyPurchases
