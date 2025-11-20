import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

// Create connection pool
export const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
})

// Test connection
pool.on('connect', () => {
  console.log('✅ Database connected successfully')
})

pool.on('error', (err) => {
  console.error('❌ Unexpected database error:', err)
  process.exit(-1)
})

// Initialize database tables
export const initializeDatabase = async () => {
  const client = await pool.connect()
  
  try {
    console.log('🔧 Initializing database...')
    
    // Create users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL CHECK (role IN ('farmer', 'buyer', 'expert', 'admin')),
        kyc_status VARCHAR(50) DEFAULT 'not_submitted' CHECK (kyc_status IN ('not_submitted', 'pending', 'approved', 'rejected')),
        rating DECIMAL(3,2) DEFAULT 0,
        total_ratings INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create KYC table
    await client.query(`
      CREATE TABLE IF NOT EXISTS kyc (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        business_name VARCHAR(255),
        farm_location TEXT,
        farm_size INTEGER,
        phone_number VARCHAR(50),
        id_type VARCHAR(50),
        id_number VARCHAR(100),
        documents JSONB,
        status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
        rejection_reason TEXT,
        submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        reviewed_at TIMESTAMP,
        reviewed_by INTEGER REFERENCES users(id)
      )
    `)

    // Create produce table
    await client.query(`
      CREATE TABLE IF NOT EXISTS produce (
        id SERIAL PRIMARY KEY,
        farmer_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        variety VARCHAR(100) NOT NULL,
        quantity INTEGER NOT NULL,
        price_per_kg DECIMAL(10,2) NOT NULL,
        description TEXT,
        harvest_date DATE,
        images JSONB,
        ai_grade VARCHAR(10),
        ai_quality_score DECIMAL(5,2),
        status VARCHAR(50) DEFAULT 'available' CHECK (status IN ('available', 'sold', 'reserved', 'draft')),
        certificate_id VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create certificates table
    await client.query(`
      CREATE TABLE IF NOT EXISTS certificates (
        id VARCHAR(100) PRIMARY KEY,
        produce_id INTEGER REFERENCES produce(id) ON DELETE CASCADE,
        grade VARCHAR(10) NOT NULL,
        quality_score DECIMAL(5,2) NOT NULL,
        inspection_details JSONB,
        issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        blockchain_placeholder VARCHAR(255)
      )
    `)

    // Create transactions table
    await client.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        produce_id INTEGER REFERENCES produce(id),
        buyer_id INTEGER REFERENCES users(id),
        farmer_id INTEGER REFERENCES users(id),
        quantity INTEGER NOT NULL,
        total_amount DECIMAL(10,2) NOT NULL,
        status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'in_escrow', 'in_transit', 'delivered', 'completed', 'cancelled')),
        payment_held BOOLEAN DEFAULT TRUE,
        delivery_confirmed BOOLEAN DEFAULT FALSE,
        rating INTEGER CHECK (rating >= 1 AND rating <= 5),
        review TEXT,
        fraud_check_status VARCHAR(50) DEFAULT 'passed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        completed_at TIMESTAMP
      )
    `)

    // Create forum_posts table
    await client.query(`
      CREATE TABLE IF NOT EXISTS forum_posts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        category VARCHAR(100),
        tags JSONB,
        likes INTEGER DEFAULT 0,
        has_expert_reply BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create forum_replies table
    await client.query(`
      CREATE TABLE IF NOT EXISTS forum_replies (
        id SERIAL PRIMARY KEY,
        post_id INTEGER REFERENCES forum_posts(id) ON DELETE CASCADE,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        content TEXT NOT NULL,
        likes INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create market_data table
    await client.query(`
      CREATE TABLE IF NOT EXISTS market_data (
        id SERIAL PRIMARY KEY,
        date DATE NOT NULL,
        variety VARCHAR(100),
        avg_price DECIMAL(10,2),
        volume INTEGER,
        forecast_price DECIMAL(10,2),
        created_by INTEGER REFERENCES users(id),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create indexes
    await client.query('CREATE INDEX IF NOT EXISTS idx_users_email ON users(email)')
    await client.query('CREATE INDEX IF NOT EXISTS idx_produce_farmer ON produce(farmer_id)')
    await client.query('CREATE INDEX IF NOT EXISTS idx_produce_status ON produce(status)')
    await client.query('CREATE INDEX IF NOT EXISTS idx_transactions_buyer ON transactions(buyer_id)')
    await client.query('CREATE INDEX IF NOT EXISTS idx_transactions_farmer ON transactions(farmer_id)')
    await client.query('CREATE INDEX IF NOT EXISTS idx_forum_posts_user ON forum_posts(user_id)')

    console.log('✅ Database tables initialized')
    
    // Seed demo users if none exist
    await seedDemoData(client)
    
  } catch (error) {
    console.error('❌ Database initialization error:', error)
    throw error
  } finally {
    client.release()
  }
}

// Seed demo data
const seedDemoData = async (client) => {
  try {
    const { rows } = await client.query('SELECT COUNT(*) FROM users')
    const userCount = parseInt(rows[0].count)
    
    if (userCount === 0) {
      console.log('🌱 Seeding demo data...')
      
      // Import bcrypt dynamically for seeding
      const bcrypt = await import('bcryptjs')
      const hashedPassword = await bcrypt.default.hash('password123', 10)
      
      await client.query(`
        INSERT INTO users (name, email, password, role, kyc_status) VALUES
        ('John Farmer', 'farmer@demo.com', $1, 'farmer', 'approved'),
        ('Jane Buyer', 'buyer@demo.com', $1, 'buyer', 'not_submitted'),
        ('Dr. Expert', 'expert@demo.com', $1, 'expert', 'not_submitted'),
        ('Admin User', 'admin@demo.com', $1, 'admin', 'not_submitted')
      `, [hashedPassword])
      
      console.log('✅ Demo users created')
    }
  } catch (error) {
    console.log('ℹ️  Demo data may already exist')
  }
}

export default pool
