import express from 'express'
import pool from '../config/database.js'
import { authenticate, authorize } from '../middleware/auth.middleware.js'

const router = express.Router()

// Get dashboard stats
router.get('/stats', authenticate, authorize('admin'), async (req, res) => {
  try {
    const usersCount = await pool.query('SELECT COUNT(*) FROM users')
    const pendingKYC = await pool.query('SELECT COUNT(*) FROM kyc WHERE status = $1', ['pending'])
    const activeListings = await pool.query('SELECT COUNT(*) FROM produce WHERE status = $1', ['available'])
    const transactions = await pool.query('SELECT COUNT(*) FROM transactions')
    
    res.json({
      totalUsers: parseInt(usersCount.rows[0].count),
      pendingKYC: parseInt(pendingKYC.rows[0].count),
      activeListings: parseInt(activeListings.rows[0].count),
      totalTransactions: parseInt(transactions.rows[0].count)
    })
  } catch (error) {
    console.error('Get stats error:', error)
    res.status(500).json({ message: 'Failed to fetch stats' })
  }
})

// Get pending KYC applications
router.get('/kyc/pending', authenticate, authorize('admin'), async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT k.*, u.name, u.email
       FROM kyc k
       JOIN users u ON k.user_id = u.id
       WHERE k.status = $1
       ORDER BY k.submitted_at DESC`,
      ['pending']
    )
    
    res.json(rows)
  } catch (error) {
    console.error('Get pending KYC error:', error)
    res.status(500).json({ message: 'Failed to fetch pending KYC' })
  }
})

// Approve KYC
router.patch('/kyc/:id/approve', authenticate, authorize('admin'), async (req, res) => {
  const client = await pool.connect()
  
  try {
    await client.query('BEGIN')
    
    const kycResult = await client.query(
      'SELECT user_id FROM kyc WHERE id = $1',
      [req.params.id]
    )
    
    if (kycResult.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'KYC not found' })
    }
    
    const userId = kycResult.rows[0].user_id
    
    await client.query(
      'UPDATE kyc SET status = $1, reviewed_at = CURRENT_TIMESTAMP, reviewed_by = $2 WHERE id = $3',
      ['approved', req.user.id, req.params.id]
    )
    
    await client.query(
      'UPDATE users SET kyc_status = $1 WHERE id = $2',
      ['approved', userId]
    )
    
    await client.query('COMMIT')
    
    res.json({ message: 'KYC approved successfully' })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Approve KYC error:', error)
    res.status(500).json({ message: 'Failed to approve KYC' })
  } finally {
    client.release()
  }
})

// Reject KYC
router.patch('/kyc/:id/reject', authenticate, authorize('admin'), async (req, res) => {
  const client = await pool.connect()
  
  try {
    await client.query('BEGIN')
    
    const { reason } = req.body
    
    const kycResult = await client.query(
      'SELECT user_id FROM kyc WHERE id = $1',
      [req.params.id]
    )
    
    if (kycResult.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'KYC not found' })
    }
    
    const userId = kycResult.rows[0].user_id
    
    await client.query(
      'UPDATE kyc SET status = $1, rejection_reason = $2, reviewed_at = CURRENT_TIMESTAMP, reviewed_by = $3 WHERE id = $4',
      ['rejected', reason, req.user.id, req.params.id]
    )
    
    await client.query(
      'UPDATE users SET kyc_status = $1 WHERE id = $2',
      ['rejected', userId]
    )
    
    await client.query('COMMIT')
    
    res.json({ message: 'KYC rejected' })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Reject KYC error:', error)
    res.status(500).json({ message: 'Failed to reject KYC' })
  } finally {
    client.release()
  }
})

// Get all users
router.get('/users', authenticate, authorize('admin'), async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, name, email, role, kyc_status, rating, total_ratings, created_at FROM users ORDER BY created_at DESC'
    )
    
    res.json(rows)
  } catch (error) {
    console.error('Get users error:', error)
    res.status(500).json({ message: 'Failed to fetch users' })
  }
})

export default router
