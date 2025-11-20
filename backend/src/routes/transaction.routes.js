import express from 'express'
import pool from '../config/database.js'
import { authenticate, authorize } from '../middleware/auth.middleware.js'

const router = express.Router()

// Create transaction (purchase)
router.post('/', authenticate, authorize('buyer'), async (req, res) => {
  const client = await pool.connect()
  
  try {
    await client.query('BEGIN')
    
    const { produceId, quantity } = req.body
    
    // Get produce details
    const produceResult = await client.query(
      'SELECT * FROM produce WHERE id = $1 AND status = $2',
      [produceId, 'available']
    )
    
    if (produceResult.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'Produce not available' })
    }
    
    const produce = produceResult.rows[0]
    
    if (produce.quantity < quantity) {
      await client.query('ROLLBACK')
      return res.status(400).json({ message: 'Insufficient quantity' })
    }
    
    const totalAmount = produce.price_per_kg * quantity
    
    // Create transaction
    const transactionResult = await client.query(
      `INSERT INTO transactions (produce_id, buyer_id, farmer_id, quantity, total_amount, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [produceId, req.user.id, produce.farmer_id, quantity, totalAmount, 'in_escrow']
    )
    
    // Update produce quantity
    const newQuantity = produce.quantity - quantity
    const newStatus = newQuantity === 0 ? 'sold' : 'available'
    
    await client.query(
      'UPDATE produce SET quantity = $1, status = $2 WHERE id = $3',
      [newQuantity, newStatus, produceId]
    )
    
    await client.query('COMMIT')
    
    res.status(201).json({
      message: 'Purchase initiated with escrow',
      transaction: transactionResult.rows[0]
    })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Transaction error:', error)
    res.status(500).json({ message: 'Transaction failed' })
  } finally {
    client.release()
  }
})

// Confirm delivery (buyer)
router.patch('/:id/confirm-delivery', authenticate, authorize('buyer'), async (req, res) => {
  const client = await pool.connect()
  
  try {
    await client.query('BEGIN')
    
    const transactionResult = await client.query(
      'SELECT * FROM transactions WHERE id = $1 AND buyer_id = $2',
      [req.params.id, req.user.id]
    )
    
    if (transactionResult.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'Transaction not found' })
    }
    
    // Update transaction
    await client.query(
      `UPDATE transactions 
       SET status = $1, delivery_confirmed = $2, payment_held = $3, completed_at = CURRENT_TIMESTAMP
       WHERE id = $4`,
      ['completed', true, false, req.params.id]
    )
    
    await client.query('COMMIT')
    
    res.json({ message: 'Delivery confirmed, payment released to farmer' })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Confirm delivery error:', error)
    res.status(500).json({ message: 'Failed to confirm delivery' })
  } finally {
    client.release()
  }
})

// Rate farmer
router.patch('/:id/rate', authenticate, authorize('buyer'), async (req, res) => {
  const client = await pool.connect()
  
  try {
    await client.query('BEGIN')
    
    const { rating, review } = req.body
    
    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' })
    }
    
    const transactionResult = await client.query(
      'SELECT * FROM transactions WHERE id = $1 AND buyer_id = $2 AND status = $3',
      [req.params.id, req.user.id, 'completed']
    )
    
    if (transactionResult.rows.length === 0) {
      await client.query('ROLLBACK')
      return res.status(404).json({ message: 'Transaction not found or not completed' })
    }
    
    const transaction = transactionResult.rows[0]
    
    // Update transaction with rating
    await client.query(
      'UPDATE transactions SET rating = $1, review = $2 WHERE id = $3',
      [rating, review, req.params.id]
    )
    
    // Update farmer's rating
    const farmerResult = await client.query(
      'SELECT rating, total_ratings FROM users WHERE id = $1',
      [transaction.farmer_id]
    )
    
    const farmer = farmerResult.rows[0]
    const newTotalRatings = farmer.total_ratings + 1
    const newRating = ((farmer.rating * farmer.total_ratings) + rating) / newTotalRatings
    
    await client.query(
      'UPDATE users SET rating = $1, total_ratings = $2 WHERE id = $3',
      [newRating, newTotalRatings, transaction.farmer_id]
    )
    
    await client.query('COMMIT')
    
    res.json({ message: 'Rating submitted successfully' })
  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Rating error:', error)
    res.status(500).json({ message: 'Failed to submit rating' })
  } finally {
    client.release()
  }
})

// Get buyer's purchases
router.get('/buyer/purchases', authenticate, authorize('buyer'), async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT t.*, p.name as produce_name, p.variety, u.name as farmer_name
       FROM transactions t
       JOIN produce p ON t.produce_id = p.id
       JOIN users u ON t.farmer_id = u.id
       WHERE t.buyer_id = $1
       ORDER BY t.created_at DESC`,
      [req.user.id]
    )
    
    res.json(rows)
  } catch (error) {
    console.error('Get purchases error:', error)
    res.status(500).json({ message: 'Failed to fetch purchases' })
  }
})

// Get farmer's sales
router.get('/farmer/sales', authenticate, authorize('farmer'), async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT t.*, p.name as produce_name, u.name as buyer_name
       FROM transactions t
       JOIN produce p ON t.produce_id = p.id
       JOIN users u ON t.buyer_id = u.id
       WHERE t.farmer_id = $1
       ORDER BY t.created_at DESC`,
      [req.user.id]
    )
    
    res.json(rows)
  } catch (error) {
    console.error('Get sales error:', error)
    res.status(500).json({ message: 'Failed to fetch sales' })
  }
})

export default router
