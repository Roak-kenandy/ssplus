import { Router } from 'express'
import { requireAdminKey } from '../middleware/requireAdminKey.js'
import {
  healthCheck,
  scanPrize,
  claimPrize,
  resetDevice,
} from '../controllers/redemption.controller.js'

const router = Router()

router.get('/health', healthCheck)
router.post('/redemptions/scan', ...scanPrize)
router.post('/redemptions/claim', ...claimPrize)
router.post('/redemptions/reset', requireAdminKey, ...resetDevice)

export default router
