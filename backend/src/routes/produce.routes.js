import express from 'express'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import pool from '../config/database.js'
import { authenticate, authorize, checkKYC } from '../middleware/auth.middleware.js'
import { simulateAIGrading, generateCertificate } from '../services/ai.service.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'))
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({ 
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)
    
    if (extname && mimetype) {
      return cb(null, true)
    }
    cb(new Error('Only images are allowed'))
  }
})

// Upload produce
router.post('/', authenticate, authorize('farmer'), checkKYC, upload.array('images', 5), async (req, res) => {
  try {
    const { name, variety, quantity, pricePerKg, description, harvestDate } = req.body
    const images = req.files ? req.files.map(f => `/uploads/${f.filename}`) : []

    // Simulate AI grading
    const { grade, qualityScore } = simulateAIGrading()

    // Create produce
    const result = await pool.query(
      `INSERT INTO produce (farmer_id, name, variety, quantity, price_per_kg, description, harvest_date, images, ai_grade, ai_quality_score)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [req.user.id, name, variety, quantity, pricePerKg, description, harvestDate, JSON.stringify(images), grade, qualityScore]
    )

    const produce = result.rows[0]

    // Generate certificate
    const certificate = await generateCertificate(produce.id, grade, qualityScore)

    // Update produce with certificate ID
    await pool.query(
      'UPDATE produce SET certificate_id = $1 WHERE id = $2',
      [certificate.id, produce.id]
    )

    res.status(201).json({
      message: 'Produce uploaded and graded successfully',
      produce: { ...produce, certificateId: certificate.id },
      certificate
    })
  } catch (error) {
    console.error('Upload error:', error)
    res.status(500).json({ message: 'Failed to upload produce' })
  }
})

// Get marketplace listings
router.get('/marketplace', async (req, res) => {
  try {
    const { variety, minPrice, maxPrice, grade, search } = req.query
    
    let query = `
      SELECT p.*, u.name as farmer_name, u.rating as farmer_rating
      FROM produce p
      JOIN users u ON p.farmer_id = u.id
      WHERE p.status = 'available'
    `
    const params = []
    let paramIndex = 1

    if (variety) {
      query += ` AND p.variety = $${paramIndex++}`
      params.push(variety)
    }
    if (minPrice) {
      query += ` AND p.price_per_kg >= $${paramIndex++}`
      params.push(minPrice)
    }
    if (maxPrice) {
      query += ` AND p.price_per_kg <= $${paramIndex++}`
      params.push(maxPrice)
    }
    if (grade) {
      query += ` AND p.ai_grade = $${paramIndex++}`
      params.push(grade)
    }
    if (search) {
      query += ` AND (p.name ILIKE $${paramIndex++} OR p.description ILIKE $${paramIndex++})`
      params.push(`%${search}%`, `%${search}%`)
    }

    query += ' ORDER BY p.created_at DESC LIMIT 50'

    const { rows } = await pool.query(query, params)
    
    res.json(rows.map(row => ({
      id: row.id,
      name: row.name,
      variety: row.variety,
      quantity: row.quantity,
      pricePerKg: parseFloat(row.price_per_kg),
      description: row.description,
      images: row.images,
      aiGrade: row.ai_grade,
      certified: !!row.certificate_id,
      farmerName: row.farmer_name,
      farmerRating: parseFloat(row.farmer_rating),
      createdAt: row.created_at
    })))
  } catch (error) {
    console.error('Marketplace error:', error)
    res.status(500).json({ message: 'Failed to fetch marketplace' })
  }
})

// Get farmer's produce
router.get('/farmer/my-produce', authenticate, authorize('farmer'), async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM produce WHERE farmer_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    )
    
    res.json(rows.map(row => ({
      id: row.id,
      name: row.name,
      variety: row.variety,
      quantity: row.quantity,
      pricePerKg: parseFloat(row.price_per_kg),
      description: row.description,
      images: row.images,
      aiGrade: row.ai_grade,
      status: row.status,
      certificateId: row.certificate_id,
      createdAt: row.created_at
    })))
  } catch (error) {
    console.error('Farmer produce error:', error)
    res.status(500).json({ message: 'Failed to fetch produce' })
  }
})

// Get produce by ID
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT p.*, u.name as farmer_name, u.rating as farmer_rating
       FROM produce p
       JOIN users u ON p.farmer_id = u.id
       WHERE p.id = $1`,
      [req.params.id]
    )
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Produce not found' })
    }
    
    const row = rows[0]
    res.json({
      id: row.id,
      name: row.name,
      variety: row.variety,
      quantity: row.quantity,
      pricePerKg: parseFloat(row.price_per_kg),
      description: row.description,
      harvestDate: row.harvest_date,
      images: row.images,
      aiGrade: row.ai_grade,
      qualityScore: parseFloat(row.ai_quality_score),
      certified: !!row.certificate_id,
      certificateId: row.certificate_id,
      farmerName: row.farmer_name,
      farmerRating: parseFloat(row.farmer_rating),
      status: row.status
    })
  } catch (error) {
    console.error('Get produce error:', error)
    res.status(500).json({ message: 'Failed to fetch produce' })
  }
})

export default router
