import { useState, useEffect } from 'react'
import { Package, Award, Edit, Trash2, Eye } from 'lucide-react'
import api from '../../services/api'

const ProduceList = () => {
  const [produces, setProduces] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProduces()
  }, [])

  const fetchProduces = async () => {
    try {
      const response = await api.get('/produce/farmer/my-produce')
      setProduces(response.data)
    } catch (error) {
      console.error('Failed to fetch produces:', error)
    }
    setLoading(false)
  }

  const getGradeBadge = (grade) => {
    const grades = {
      'A+': 'badge-success',
      'A': 'badge-success',
      'B': 'badge-info',
      'C': 'badge-warning',
    }
    return grades[grade] || 'badge'
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
            My Produce
          </h1>
          <p className="text-text-secondary">
            Manage your uploaded avocados and track their status
          </p>
        </div>
        <a href="/farmer/produce/upload" className="btn-primary">
          Upload New
        </a>
      </div>

      {produces.length === 0 ? (
        <div className="card text-center py-12">
          <Package className="w-16 h-16 mx-auto mb-4 text-text-tertiary" />
          <h3 className="text-xl font-heading font-bold text-text-primary mb-2">
            No produce yet
          </h3>
          <p className="text-text-secondary mb-6">
            Start by uploading your first batch of avocados
          </p>
          <a href="/farmer/produce/upload" className="btn-primary inline-flex">
            Upload Produce
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {produces.map((produce) => (
            <div key={produce.id} className="card-hover group">
              <div className="aspect-video bg-bg-secondary rounded-lg mb-4 overflow-hidden">
                {produce.images?.[0] ? (
                  <img
                    src={produce.images[0]}
                    alt={produce.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Package className="w-12 h-12 text-text-tertiary" />
                  </div>
                )}
              </div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-heading font-bold text-text-primary">
                  {produce.name}
                </h3>
                {produce.aiGrade && (
                  <span className={`badge ${getGradeBadge(produce.aiGrade)}`}>
                    Grade {produce.aiGrade}
                  </span>
                )}
              </div>
              <p className="text-text-secondary text-sm mb-4">
                {produce.quantity} kg • ${produce.pricePerKg}/kg
              </p>
              <div className="flex items-center gap-2 mb-4">
                {produce.certificateId && (
                  <span className="badge badge-success flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Certified
                  </span>
                )}
                <span className={`badge ${produce.status === 'available' ? 'badge-info' : 'badge-warning'}`}>
                  {produce.status}
                </span>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary flex-1 text-sm py-2">
                  <Eye className="w-4 h-4 inline-block mr-1" />
                  View
                </button>
                <button className="btn-secondary p-2">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="btn-secondary p-2 text-error">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProduceList
