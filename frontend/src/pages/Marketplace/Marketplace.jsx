import { useState, useEffect } from 'react'
import { Search, Filter, Package, Award } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/api'

const Marketplace = () => {
  const navigate = useNavigate()
  const [produces, setProduces] = useState([])
  const [filters, setFilters] = useState({
    variety: '',
    minPrice: '',
    maxPrice: '',
    grade: '',
    search: '',
  })

  useEffect(() => {
    fetchProduces()
  }, [filters])

  const fetchProduces = async () => {
    try {
      const response = await api.get('/produce/marketplace', { params: filters })
      setProduces(response.data)
    } catch (error) {
      console.error('Failed to fetch marketplace:', error)
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
          Marketplace
        </h1>
        <p className="text-text-secondary">
          Browse certified avocados from trusted farmers
        </p>
      </div>

      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-tertiary" />
              <input
                type="text"
                className="input pl-10"
                placeholder="Search produce..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              />
            </div>
          </div>
          <select
            className="input"
            value={filters.variety}
            onChange={(e) => setFilters({ ...filters, variety: e.target.value })}
          >
            <option value="">All Varieties</option>
            <option value="Hass">Hass</option>
            <option value="Fuerte">Fuerte</option>
            <option value="Bacon">Bacon</option>
          </select>
          <select
            className="input"
            value={filters.grade}
            onChange={(e) => setFilters({ ...filters, grade: e.target.value })}
          >
            <option value="">All Grades</option>
            <option value="A+">Grade A+</option>
            <option value="A">Grade A</option>
            <option value="B">Grade B</option>
          </select>
          <button className="btn-secondary flex items-center justify-center gap-2">
            <Filter className="w-5 h-5" />
            Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {produces.length === 0 ? (
          <div className="col-span-full card text-center py-12">
            <Package className="w-16 h-16 mx-auto mb-4 text-text-tertiary" />
            <p className="text-text-secondary">No produce found</p>
          </div>
        ) : (
          produces.map((produce) => (
            <div
              key={produce.id}
              onClick={() => navigate(`/marketplace/${produce.id}`)}
              className="card-hover cursor-pointer group"
            >
              <div className="aspect-video bg-bg-secondary rounded-lg mb-4 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-6xl">🥑</div>
              </div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-heading font-bold text-text-primary group-hover:text-accent transition-colors">
                  {produce.name}
                </h3>
                <span className="badge badge-success">Grade {produce.aiGrade}</span>
              </div>
              <p className="text-text-secondary text-sm mb-3">
                By {produce.farmerName} • {produce.quantity} kg available
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-heading font-bold text-primary-600">
                    ${produce.pricePerKg}
                  </div>
                  <div className="text-xs text-text-tertiary">per kg</div>
                </div>
                {produce.certified && (
                  <span className="badge badge-info flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Certified
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Marketplace
