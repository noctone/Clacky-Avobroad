import { useState } from 'react'
import { Award, Package, Calendar, MapPin, ShoppingCart, Star } from 'lucide-react'
import { useParams } from 'react-router-dom'

const ProduceDetail = () => {
  const { id } = useParams()
  const [quantity, setQuantity] = useState(1)

  // Mock data
  const produce = {
    id,
    name: 'Premium Hass Avocado',
    variety: 'Hass',
    farmerName: 'Green Valley Farms',
    quantity: 500,
    pricePerKg: 2.75,
    aiGrade: 'A+',
    description: 'Premium quality Hass avocados, hand-picked and carefully sorted...',
    harvestDate: '2024-01-15',
    location: 'California, USA',
    certified: true,
    rating: 4.8,
  }

  return (
    <div className="animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div>
          <div className="aspect-square bg-bg-secondary rounded-2xl overflow-hidden mb-4">
            <div className="w-full h-full flex items-center justify-center text-9xl">🥑</div>
          </div>
        </div>

        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
                {produce.name}
              </h1>
              <p className="text-text-secondary">by {produce.farmerName}</p>
            </div>
            <span className="badge badge-success text-lg px-4 py-2">
              Grade {produce.aiGrade}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-6">
            {produce.certified && (
              <span className="badge badge-info flex items-center gap-1">
                <Award className="w-4 h-4" />
                AI Certified
              </span>
            )}
            <span className="flex items-center gap-1 text-warning">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-text-primary font-medium">{produce.rating}</span>
            </span>
          </div>

          <div className="card bg-bg-secondary mb-6">
            <div className="text-4xl font-heading font-bold text-primary-600 mb-1">
              ${produce.pricePerKg}
            </div>
            <div className="text-text-secondary">per kilogram</div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-3 text-text-secondary">
              <Package className="w-5 h-5" />
              <span>{produce.quantity} kg available</span>
            </div>
            <div className="flex items-center gap-3 text-text-secondary">
              <Calendar className="w-5 h-5" />
              <span>Harvested: {produce.harvestDate}</span>
            </div>
            <div className="flex items-center gap-3 text-text-secondary">
              <MapPin className="w-5 h-5" />
              <span>{produce.location}</span>
            </div>
          </div>

          <div className="card bg-bg-secondary mb-6">
            <label className="label">Quantity (kg)</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="btn-secondary w-12"
              >
                -
              </button>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="input text-center flex-1"
                min="1"
                max={produce.quantity}
              />
              <button
                onClick={() => setQuantity(Math.min(produce.quantity, quantity + 1))}
                className="btn-secondary w-12"
              >
                +
              </button>
            </div>
            <div className="mt-4 flex items-center justify-between text-lg">
              <span className="text-text-secondary">Total:</span>
              <span className="font-heading font-bold text-text-primary">
                ${(quantity * produce.pricePerKg).toFixed(2)}
              </span>
            </div>
          </div>

          <button className="btn-primary w-full text-lg flex items-center justify-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Purchase with Escrow
          </button>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-heading font-bold text-text-primary mb-4">
          Description
        </h2>
        <p className="text-text-secondary leading-relaxed">{produce.description}</p>
      </div>
    </div>
  )
}

export default ProduceDetail
