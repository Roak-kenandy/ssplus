import { redemptionRepository } from '../repositories/redemption.repository.js'
import { NotFoundError } from '../utils/apiError.js'
import {
  mapRowToRecord,
  type RedemptionRecord,
  type ScanResponse,
} from '../types/redemption.types.js'

/** Grace window: treat rapid re-requests as same session (React Strict Mode) */
const SESSION_GRACE_MS = 30_000

export class RedemptionService {
  async scan(prizeId: string, deviceId: string): Promise<ScanResponse> {
    const prizeExists = await redemptionRepository.prizeExists(prizeId)
    if (!prizeExists) {
      throw new NotFoundError(`Prize "${prizeId}" not found`)
    }

    const existing = await redemptionRepository.findByPrizeAndDevice(prizeId, deviceId)

    if (!existing) {
      const created = await redemptionRepository.create(prizeId, deviceId)
      return {
        status: 'active',
        record: mapRowToRecord(created),
      }
    }

    const record = mapRowToRecord(existing)
    const ageMs = Date.now() - existing.redeemed_at.getTime()

    if (!existing.is_claimed && ageMs < SESSION_GRACE_MS) {
      return { status: 'active', record }
    }

    if (existing.is_claimed) {
      return { status: 'already_redeemed', record }
    }

    return { status: 'already_redeemed', record }
  }

  async claim(prizeId: string, deviceId: string): Promise<RedemptionRecord> {
    const existing = await redemptionRepository.findByPrizeAndDevice(prizeId, deviceId)
    if (!existing) {
      throw new NotFoundError('Redemption not found. Please scan the QR code first.')
    }

    if (existing.is_claimed) {
      return mapRowToRecord(existing)
    }

    const updated = await redemptionRepository.markClaimed(prizeId, deviceId)
    if (!updated) {
      throw new NotFoundError('Failed to claim prize')
    }

    return mapRowToRecord(updated)
  }

  async resetDevice(deviceId: string): Promise<{ deleted: number }> {
    const deleted = await redemptionRepository.deleteByDevice(deviceId)
    return { deleted }
  }
}

export const redemptionService = new RedemptionService()
