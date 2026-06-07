import express, { Request, Response } from 'express'

const router = express.Router()

// Mock IPO data
const ipos = [
  {
    id: 1,
    name: 'TechCorp Industries',
    symbol: 'TECH',
    description: 'Leading technology innovation company',
    sector: 'Technology',
    launchDate: '2024-06-15',
    priceRange: { min: 25, max: 30 },
    totalShares: 5000000,
    minInvestment: 1000,
    riskLevel: 'Medium',
    rating: 4.5,
    reviews: 128,
  },
  {
    id: 2,
    name: 'GreenEnergy Solutions',
    symbol: 'GREEN',
    description: 'Renewable energy provider',
    sector: 'Energy',
    launchDate: '2024-07-01',
    priceRange: { min: 18, max: 22 },
    totalShares: 3000000,
    minInvestment: 500,
    riskLevel: 'Low',
    rating: 4.8,
    reviews: 95,
  },
  {
    id: 3,
    name: 'HealthTech Innovations',
    symbol: 'HLTH',
    description: 'Healthcare technology solutions',
    sector: 'Healthcare',
    launchDate: '2024-07-15',
    priceRange: { min: 30, max: 35 },
    totalShares: 4000000,
    minInvestment: 1500,
    riskLevel: 'Low',
    rating: 4.7,
    reviews: 156,
  },
]

// Get all IPOs
router.get('/', (req: Request, res: Response) => {
  res.json(ipos)
})

// Get single IPO
router.get('/:id', (req: Request, res: Response) => {
  const ipo = ipos.find((i) => i.id === parseInt(req.params.id))
  if (!ipo) {
    return res.status(404).json({ message: 'IPO not found' })
  }
  res.json(ipo)
})

// Get IPO recommendations
router.get('/recommendations/list', (req: Request, res: Response) => {
  res.json(ipos.slice(0, 3))
})

export default router