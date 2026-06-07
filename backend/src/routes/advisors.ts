import express, { Request, Response } from 'express'

const router = express.Router()

const advisors = [
  {
    id: 1,
    name: 'John Smith',
    specialization: 'IPO Investment',
    yearsExperience: 15,
    rating: 4.9,
    reviews: 234,
    hourlyRate: 150,
    bio: 'Expert in IPO investments and portfolio management',
    available: true,
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    specialization: 'Risk Management',
    yearsExperience: 12,
    rating: 4.7,
    reviews: 189,
    hourlyRate: 120,
    bio: 'Specialized in portfolio risk assessment',
    available: true,
  },
  {
    id: 3,
    name: 'Michael Chen',
    specialization: 'Tax Strategy',
    yearsExperience: 18,
    rating: 4.8,
    reviews: 267,
    hourlyRate: 180,
    bio: 'Expert in tax-efficient investing strategies',
    available: true,
  },
]

// Get all advisors
router.get('/', (req: Request, res: Response) => {
  res.json(advisors)
})

// Get advisor by id
router.get('/:id', (req: Request, res: Response) => {
  const advisor = advisors.find((a) => a.id === parseInt(req.params.id))
  if (!advisor) {
    return res.status(404).json({ message: 'Advisor not found' })
  }
  res.json(advisor)
})

export default router