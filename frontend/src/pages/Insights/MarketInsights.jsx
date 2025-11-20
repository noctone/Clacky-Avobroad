import { TrendingUp, DollarSign, BarChart3 } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const MarketInsights = () => {
  const priceData = [
    { month: 'Jan', price: 2.3 },
    { month: 'Feb', price: 2.5 },
    { month: 'Mar', price: 2.8 },
    { month: 'Apr', price: 2.6 },
    { month: 'May', price: 2.9 },
    { month: 'Jun', price: 3.1 },
  ]

  const volumeData = [
    { variety: 'Hass', volume: 450 },
    { variety: 'Fuerte', volume: 320 },
    { variety: 'Bacon', volume: 180 },
    { variety: 'Reed', volume: 95 },
  ]

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-text-primary mb-2">
          Market Insights
        </h1>
        <p className="text-text-secondary">
          Real-time data and forecasting for informed decisions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary-500 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-heading font-bold text-text-primary">$2.89</div>
              <div className="text-sm text-text-secondary">Avg. Price/kg</div>
            </div>
          </div>
          <div className="text-xs text-success">↑ 8.5% from last month</div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-info flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-heading font-bold text-text-primary">1,045</div>
              <div className="text-sm text-text-secondary">Tons Traded</div>
            </div>
          </div>
          <div className="text-xs text-success">↑ 12.3% from last month</div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-warning flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-2xl font-heading font-bold text-text-primary">$3.15</div>
              <div className="text-sm text-text-secondary">Forecast (30d)</div>
            </div>
          </div>
          <div className="text-xs text-warning">↑ Bullish trend</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-heading font-bold text-text-primary mb-4">
            Price Trends
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="price" stroke="#6B8E23" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 className="text-xl font-heading font-bold text-text-primary mb-4">
            Volume by Variety
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={volumeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="variety" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="volume" fill="#6B8E23" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default MarketInsights
