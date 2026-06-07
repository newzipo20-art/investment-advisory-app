import express, { Request, Response } from 'express'
import { AuthRequest } from '../middleware/auth'
import Stripe from 'stripe'

const router = express.Router()

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
})

// Create payment intent
router.post('/create-intent', async (req: AuthRequest, res: Response) => {
  try {
    const { amount, currency = 'usd', description } = req.body

    if (!amount) {
      return res.status(400).json({ message: 'Amount is required' })
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency,
      description,
      metadata: {
        userId: req.user?.id,
      },
    })

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    res.status(500).json({ message: 'Payment creation failed', error })
  }
})

// Confirm payment
router.post('/confirm', async (req: AuthRequest, res: Response) => {
  try {
    const { paymentIntentId } = req.body

    if (!paymentIntentId) {
      return res.status(400).json({ message: 'Payment Intent ID is required' })
    }

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

    if (paymentIntent.status === 'succeeded') {
      res.json({
        message: 'Payment successful',
        paymentIntent,
      })
    } else {
      res.status(400).json({
        message: 'Payment not completed',
        status: paymentIntent.status,
      })
    }
  } catch (error) {
    res.status(500).json({ message: 'Payment confirmation failed', error })
  }
})

export default router