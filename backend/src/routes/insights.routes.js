import express from 'express'
import pool from '../config/database.js'

const router = express.Router()

// Get market insights
router.get('/', async (req, res) => {
  try {
    // Get recent market data
    const { rows } = await pool.query(
      `SELECT * FROM market_data 
       ORDER BY date DESC 
       LIMIT 30`
    )
    
    // Calculate real statistics from data
    const hassData = rows.filter(r => r.variety === 'Hass')
    const latestHass = hassData[0]
    const previousHass = hassData[1]
    
    const totalVolume = rows.slice(0, 4).reduce((sum, r) => sum + parseInt(r.volume || 0), 0)
    const previousVolume = rows.slice(4, 8).reduce((sum, r) => sum + parseInt(r.volume || 0), 0)
    
    const priceChange = previousHass ? 
      ((parseFloat(latestHass.avg_price) - parseFloat(previousHass.avg_price)) / parseFloat(previousHass.avg_price) * 100).toFixed(1) : 0
    
    const volumeChange = previousVolume ? 
      ((totalVolume - previousVolume) / previousVolume * 100).toFixed(1) : 0
    
    const stats = {
      avgPrice: latestHass ? parseFloat(latestHass.avg_price).toFixed(2) : '2.89',
      totalVolume: totalVolume || 1045,
      forecastPrice: latestHass ? parseFloat(latestHass.forecast_price).toFixed(2) : '3.15',
      priceChange: parseFloat(priceChange),
      volumeChange: parseFloat(volumeChange)
    }
    
    // Generate price history from data
    const priceHistory = generatePriceHistoryFromData(rows)
    const volumeByVariety = generateVolumeFromData(rows)
    
    res.json({
      stats,
      data: rows,
      priceHistory,
      volumeByVariety
    })
  } catch (error) {
    console.error('Get insights error:', error)
    res.status(500).json({ message: 'Failed to fetch insights' })
  }
})

// Data generators from DB
const generatePriceHistoryFromData = (rows) => {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const hassData = rows.filter(r => r.variety === 'Hass').reverse()
  
  return hassData.slice(-6).map(row => {
    const date = new Date(row.date)
    return {
      month: monthNames[date.getMonth()],
      price: parseFloat(row.avg_price)
    }
  })
}

const generateVolumeFromData = (rows) => {
  const latestDate = rows[0]?.date
  const latestData = rows.filter(r => r.date.getTime() === new Date(latestDate).getTime())
  
  return latestData.map(row => ({
    variety: row.variety,
    volume: parseInt(row.volume)
  }))
}

export default router
