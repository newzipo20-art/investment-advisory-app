import express, { Request, Response } from 'express'
import { AuthRequest } from '../middleware/auth'

const router = express.Router()

// Mock portfolio data
const portfolios: any[] = []

// Get portfolio
router.get('/', (req: AuthRequest, res: Response) => {
  const portfolio = portfolios.find((p) => p.userId === req.user?.id) || {
    userId: req.user?.id,
    holdings: [
      { ipoId: 1, shares: 100, purchasePrice: 25, currentPrice: 28.5 },
      { ipoId: 2, shares: 50, purchasePrice: 20, currentPrice: 21.2 },
    ],
    totalValue: 4310,
    cashBalance: 10000,
  }

  res.json(portfolio)
})

// Update portfolio - Buy shares
router.post('/buy', (req: AuthRequest, res: Response) => {
  const { ipoId, shares, price } = req.body

  res.json({
    message: 'Purchase successful',
    transaction: {
      ipoId,
      shares,
      price,
      total: shares * price,
      timestamp: new Date(),
    },
  })
})

// Sell shares
router.post('/sell', (req: AuthRequest, res: Response) => {
  const { ipoId, shares, price } = req.body

  res.json({
    message: 'Sale successful',
    transaction: {
      ipoId,
      shares,
      price,
      total: shares * price,
      timestamp: new Date(),
    },
  })
})

export default router