import type { Request, Response, NextFunction } from 'express'
import { z } from 'zod'
import { ApiError } from '../utils/apiError.js'

export function validateBody<T extends z.ZodType>(schema: T) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body)
    if (!result.success) {
      const message = result.error.errors.map((e) => e.message).join(', ')
      next(new ApiError(400, message, 'VALIDATION_ERROR'))
      return
    }
    req.body = result.data
    next()
  }
}
