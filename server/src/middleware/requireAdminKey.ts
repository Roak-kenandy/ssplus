import type { Request, Response, NextFunction } from 'express'
import { env } from '../config/env.js'
import { UnauthorizedError } from '../utils/apiError.js'

export function requireAdminKey(req: Request, _res: Response, next: NextFunction): void {
  const key = req.headers['x-admin-key']
  if (!key || key !== env.ADMIN_API_KEY) {
    next(new UnauthorizedError('Invalid admin key'))
    return
  }
  next()
}
