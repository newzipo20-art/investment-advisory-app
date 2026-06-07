import express, { Request, Response } from 'express'
import { AuthRequest } from '../middleware/auth'

const router = express.Router()

const consultations: any[] = []

// Book consultation
router.post('/', (req: AuthRequest, res: Response) => {
  const { advisorId, date, time, topic } = req.body

  if (!advisorId || !date || !time || !topic) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  const consultation = {
    id: consultations.length + 1,
    userId: req.user?.id,
    advisorId,
    date,
    time,
    topic,
    status: 'scheduled',
    createdAt: new Date(),
  }

  consultations.push(consultation)

  res.status(201).json({
    message: 'Consultation booked successfully',
    consultation,
  })
})

// Get user consultations
router.get('/', (req: AuthRequest, res: Response) => {
  const userConsultations = consultations.filter((c) => c.userId === req.user?.id)
  res.json(userConsultations)
})

// Cancel consultation
router.delete('/:id', (req: AuthRequest, res: Response) => {
  const index = consultations.findIndex((c) => c.id === parseInt(req.params.id))
  if (index === -1) {
    return res.status(404).json({ message: 'Consultation not found' })
  }

  consultations[index].status = 'cancelled'
  res.json({ message: 'Consultation cancelled' })
})

export default router