export interface RedemptionRow {
  id: number
  prize_id: string
  device_id: string
  coupon_code: string
  is_claimed: number
  redeemed_at: Date
  claimed_at: Date | null
}

export interface RedemptionRecord {
  prizeId: string
  deviceId: string
  couponCode: string
  redeemedAt: string
  claimed: boolean
  claimedAt: string | null
}

export type RedemptionStatus = 'available' | 'active' | 'already_redeemed' | 'claimed'

export interface ScanResponse {
  status: RedemptionStatus
  record?: RedemptionRecord
}

export function mapRowToRecord(row: RedemptionRow): RedemptionRecord {
  return {
    prizeId: row.prize_id,
    deviceId: row.device_id,
    couponCode: row.coupon_code,
    redeemedAt: row.redeemed_at.toISOString(),
    claimed: row.is_claimed === 1,
    claimedAt: row.claimed_at ? row.claimed_at.toISOString() : null,
  }
}
