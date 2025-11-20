import express from 'express'
import pool from '../config/database.js'
import { authenticate, authorize } from '../middleware/auth.middleware.js'

const router = express.Router()

// Submit KYC
router.post('/', authenticate, authorize('farmer'), async (req, res) => {
  try {
    const { businessName, farmLocation, farmSize, phoneNumber, idType, idNumber } = req.body
    
    // Check if KYC already exists
    const existing = await pool.query(
      'SELECT id FROM kyc WHERE user_id = $1',
      [req.user.id]
    )
    
    if (existing.rows.length > 0) {
      return res.status(400).json({ message: 'KYC already submitted' })
    }
    
    // Create KYC
    const result = await pool.query(
      `INSERT INTO kyc (user_id, business_name, farm_location, farm_size, phone_number, id_type, id_number, documents, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [req.user.id, businessName, farmLocation, farmSize, phoneNumber, idType, idNumber, JSON.stringify([]), 'pending']
    )
    
    // Update user KYC status
    await pool.query(
      'UPDATE users SET kyc_status = $1 WHERE id = $2',
      ['pending', req.user.id]
    )
    
    res.status(201).json({
      message: 'KYC submitted successfully',
      kyc: result.rows[0]
    })
  } catch (error) {
    console.error('KYC submission error:', error)
    res.status(500).json({ message: 'Failed to submit KYC' })
  }
})

// Get own KYC status
router.get('/status', authenticate, authorize('farmer'), async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM kyc WHERE user_id = $1',
      [req.user.id]
    )
    
    if (rows.length === 0) {
      return res.json({ status: 'not_submitted' })
    }
    
    res.json(rows[0])
  } catch (error) {
    console.error('Get KYC status error:', error)
    res.status(500).json({ message: 'Failed to fetch KYC status' })
  }
})

export default router
