import express from 'express'
import pool from '../config/database.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()

// Get all posts
router.get('/posts', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT 
        fp.*,
        u.name as author,
        u.role,
        (SELECT COUNT(*) FROM forum_replies WHERE post_id = fp.id) as replies
       FROM forum_posts fp
       JOIN users u ON fp.user_id = u.id
       ORDER BY fp.created_at DESC
       LIMIT 50`
    )
    
    res.json(rows)
  } catch (error) {
    console.error('Get posts error:', error)
    res.status(500).json({ message: 'Failed to fetch posts' })
  }
})

// Create post
router.post('/posts', authenticate, async (req, res) => {
  try {
    const { title, content, category, tags } = req.body
    
    const result = await pool.query(
      `INSERT INTO forum_posts (user_id, title, content, category, tags)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [req.user.id, title, content, category, JSON.stringify(tags || [])]
    )
    
    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error('Create post error:', error)
    res.status(500).json({ message: 'Failed to create post' })
  }
})

// Get post replies
router.get('/posts/:id/replies', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT fr.*, u.name as author, u.role
       FROM forum_replies fr
       JOIN users u ON fr.user_id = u.id
       WHERE fr.post_id = $1
       ORDER BY fr.created_at ASC`,
      [req.params.id]
    )
    
    res.json(rows)
  } catch (error) {
    console.error('Get replies error:', error)
    res.status(500).json({ message: 'Failed to fetch replies' })
  }
})

// Create reply
router.post('/posts/:id/replies', authenticate, async (req, res) => {
  try {
    const { content } = req.body
    
    const result = await pool.query(
      `INSERT INTO forum_replies (post_id, user_id, content)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [req.params.id, req.user.id, content]
    )
    
    // Update post if expert replied
    if (req.user.role === 'expert') {
      await pool.query(
        'UPDATE forum_posts SET has_expert_reply = true WHERE id = $1',
        [req.params.id]
      )
    }
    
    res.status(201).json(result.rows[0])
  } catch (error) {
    console.error('Create reply error:', error)
    res.status(500).json({ message: 'Failed to create reply' })
  }
})

export default router
