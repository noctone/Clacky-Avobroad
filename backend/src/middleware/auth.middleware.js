import jwt from 'jsonwebtoken'
import pool from '../config/database.js'

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' })
    }

    const token = authHeader.substring(7)
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    
    const { rows } = await pool.query(
      'SELECT id, name, email, role, kyc_status FROM users WHERE id = $1',
      [decoded.userId]
    )
    
    if (rows.length === 0) {
      return res.status(401).json({ message: 'User not found' })
    }
    
    req.user = rows[0]
    next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ message: 'Invalid token' })
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired' })
    }
    return res.status(500).json({ message: 'Authentication error' })
  }
}

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' })
    }
    
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' })
    }
    
    next()
  }
}

export const checkKYC = async (req, res, next) => {
  try {
    if (req.user.role !== 'farmer') {
      return next()
    }
    
    if (req.user.kyc_status !== 'approved') {
      return res.status(403).json({ 
        message: 'KYC verification required',
        kycStatus: req.user.kyc_status
      })
    }
    
    next()
  } catch (error) {
    return res.status(500).json({ message: 'KYC check failed' })
  }
}
