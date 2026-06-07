import { Pool } from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const seedData = `
INSERT INTO ipos (name, symbol, description, sector, launch_date, price_min, price_max, total_shares, min_investment, risk_level, rating, reviews)
VALUES
  ('TechCorp Industries', 'TECH', 'Leading technology innovation company', 'Technology', '2024-06-15', 25, 30, 5000000, 1000, 'Medium', 4.5, 128),
  ('GreenEnergy Solutions', 'GREEN', 'Renewable energy provider', 'Energy', '2024-07-01', 18, 22, 3000000, 500, 'Low', 4.8, 95),
  ('HealthTech Innovations', 'HLTH', 'Healthcare technology solutions', 'Healthcare', '2024-07-15', 30, 35, 4000000, 1500, 'Low', 4.7, 156),
  ('FinanceApp Pro', 'FINP', 'Digital payment solutions platform', 'FinTech', '2024-08-01', 20, 25, 6000000, 800, 'Medium', 4.6, 143),
  ('CloudSync Systems', 'CLDY', 'Cloud infrastructure provider', 'Technology', '2024-08-15', 28, 32, 4500000, 1200, 'Low', 4.9, 189);
`

async function seedDatabase() {
  try {
    console.log('Seeding database...')
    const client = await pool.connect()
    await client.query(seedData)
    client.release()
    console.log('✅ Database seeded successfully')
    process.exit(0)
  } catch (error) {
    console.error('❌ Seeding failed:', error)
    process.exit(1)
  }
}

seedDatabase()