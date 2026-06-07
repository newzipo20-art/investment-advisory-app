import { Request, Response, NextFunction } from 'express'

class AppError extends Error {
  constructor(public message: string, public statusCode: number) {
    super(message)
  }
}

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500
  const message = err.message || 'Internal Server Error'

  console.error(`[${new Date().toISOString()}] ${statusCode} - ${message}`)

  res.status(statusCode).json({
    error: {
      message,
      statusCode,
      timestamp: new Date().toISOString(),
    },
  })
}

export { AppError }