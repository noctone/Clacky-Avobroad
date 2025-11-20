import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'

// Import routes
import authRoutes from './routes/auth.routes.js'
import produceRoutes from './routes/produce.routes.js'
import transactionRoutes from './routes/transaction.routes.js'
import kycRoutes from './routes/kyc.routes.js'
import forumRoutes from './routes/forum.routes.js'
import insightsRoutes from './routes/insights.routes.js'
import adminRoutes from './routes/admin.routes.js'

// Import database initialization
import { initializeDatabase } from './config/database.js'

// Load environment variables
dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/produce', produceRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/kyc', kycRoutes)
app.use('/api/forum', forumRoutes)
app.use('/api/insights', insightsRoutes)
app.use('/api/admin', adminRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Avobroad API is running' })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

// Initialize database and start server
const startServer = async () => {
  try {
    await initializeDatabase()
    app.listen(PORT, () => {
      console.log(`🥑 Avobroad server running on port ${PORT}`)
      console.log(`📍 API endpoint: http://localhost:${PORT}/api`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
