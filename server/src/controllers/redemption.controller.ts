import type { Request, Response } from 'express'
import { z } from 'zod'
import { asyncHandler } from '../middleware/errorHandler.js'
import { validateBody } from '../middleware/validateRequest.js'
import { redemptionService } from '../services/redemption.service.js'
import { testConnection } from '../config/database.js'

const scanSchema = z.object({
  prizeId: z.string().min(1, 'prizeId is required'),
  deviceId: z.string().min(8, 'deviceId is required'),
})

const claimSchema = z.object({
  prizeId: z.string().min(1, 'prizeId is required'),
  deviceId: z.string().min(8, 'deviceId is required'),
})

const resetSchema = z.object({
  deviceId: z.string().min(8, 'deviceId is required'),
})

export const healthCheck = asyncHandler(async (_req: Request, res: Response) => {
  await testConnection()
  res.json({ success: true, data: { status: 'ok', database: 'connected' } })
})

export const scanPrize = [
  validateBody(scanSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { prizeId, deviceId } = req.body as z.infer<typeof scanSchema>
    const result = await redemptionService.scan(prizeId, deviceId)
    res.json({ success: true, data: result })
  }),
]

export const claimPrize = [
  validateBody(claimSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { prizeId, deviceId } = req.body as z.infer<typeof claimSchema>
    const record = await redemptionService.claim(prizeId, deviceId)
    res.json({ success: true, data: { record } })
  }),
]

export const resetDevice = [
  validateBody(resetSchema),
  asyncHandler(async (req: Request, res: Response) => {
    const { deviceId } = req.body as z.infer<typeof resetSchema>
    const result = await redemptionService.resetDevice(deviceId)
    res.json({ success: true, data: result })
  }),
]
