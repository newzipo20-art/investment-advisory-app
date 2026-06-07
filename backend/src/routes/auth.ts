import express, { Request, Response } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const router = express.Router()

// Mock database
const users: any[] = []

// Register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { fullName, email, password, role } = req.body

    // Validate input
    if (!fullName || !email || !password || !role) {
      return res.status(400).json({ message: 'Missing required fields' })
    }

    // Check if user exists
    const existingUser = users.find((u) => u.email === email)
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = {
      id: users.length + 1,
      fullName,
      email,
      password: hashedPassword,
      role,
      createdAt: new Date(),
    }

    users.push(user)

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    )

    const { password: _, ...userWithoutPassword } = user

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: userWithoutPassword,
    })
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error })
  }
})

// Login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' })
    }

    const user = users.find((u) => u.email === email)
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRY || '7d' }
    )

    const { password: _, ...userWithoutPassword } = user

    res.json({
      message: 'Login successful',
      token,
      user: userWithoutPassword,
    })
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error })
  }
})

export default router