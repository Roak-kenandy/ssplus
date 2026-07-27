import { getDeviceId } from './deviceFingerprint'
import { api } from './api'

export interface RedemptionRecord {
  prizeId: string
  deviceId: string
  couponCode: string
  redeemedAt: string
  claimed: boolean
}

export type RedemptionStatus = 'available' | 'active' | 'already_redeemed' | 'claimed'

export async function scanPrize(
  prizeId: string
): Promise<{ status: RedemptionStatus; record?: RedemptionRecord }> {
  const deviceId = await getDeviceId()
  const result = await api.scan(prizeId, deviceId)

  if (!result.record) {
    return { status: 'available' }
  }

  const record: RedemptionRecord = {
    prizeId: result.record.prizeId,
    deviceId: result.record.deviceId,
    couponCode: result.record.couponCode,
    redeemedAt: result.record.redeemedAt,
    claimed: result.record.claimed,
  }

  return { status: result.status, record }
}

export async function claimPrize(prizeId: string): Promise<RedemptionRecord | null> {
  const deviceId = await getDeviceId()
  const result = await api.claim(prizeId, deviceId)

  return {
    prizeId: result.record.prizeId,
    deviceId: result.record.deviceId,
    couponCode: result.record.couponCode,
    redeemedAt: result.record.redeemedAt,
    claimed: result.record.claimed,
  }
}

export async function resetDevice(): Promise<number> {
  const deviceId = await getDeviceId()
  const result = await api.resetDevice(deviceId)
  return result.deleted
}
