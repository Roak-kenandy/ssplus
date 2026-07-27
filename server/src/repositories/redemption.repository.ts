import type { RowDataPacket, ResultSetHeader } from 'mysql2'
import { pool } from '../config/database.js'
import { generateCouponCode } from '../utils/couponCode.js'
import type { RedemptionRow } from '../types/redemption.types.js'

export class RedemptionRepository {
  async prizeExists(prizeId: string): Promise<boolean> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT id FROM prizes WHERE id = ? AND is_active = 1 LIMIT 1',
      [prizeId]
    )
    return rows.length > 0
  }

  async findByPrizeAndDevice(
    prizeId: string,
    deviceId: string
  ): Promise<RedemptionRow | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT id, prize_id, device_id, coupon_code, is_claimed, redeemed_at, claimed_at
       FROM redemptions
       WHERE prize_id = ? AND device_id = ?
       LIMIT 1`,
      [prizeId, deviceId]
    )
    return (rows[0] as RedemptionRow) ?? null
  }

  async create(
    prizeId: string,
    deviceId: string
  ): Promise<RedemptionRow> {
    const couponCode = generateCouponCode(prizeId)

    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO redemptions (prize_id, device_id, coupon_code)
       VALUES (?, ?, ?)`,
      [prizeId, deviceId, couponCode]
    )

    const row = await this.findById(result.insertId)
    if (!row) throw new Error('Failed to retrieve created redemption')
    return row
  }

  async findById(id: number): Promise<RedemptionRow | null> {
    const [rows] = await pool.execute<RowDataPacket[]>(
      `SELECT id, prize_id, device_id, coupon_code, is_claimed, redeemed_at, claimed_at
       FROM redemptions WHERE id = ? LIMIT 1`,
      [id]
    )
    return (rows[0] as RedemptionRow) ?? null
  }

  async markClaimed(prizeId: string, deviceId: string): Promise<RedemptionRow | null> {
    await pool.execute(
      `UPDATE redemptions
       SET is_claimed = 1, claimed_at = CURRENT_TIMESTAMP
       WHERE prize_id = ? AND device_id = ? AND is_claimed = 0`,
      [prizeId, deviceId]
    )
    return this.findByPrizeAndDevice(prizeId, deviceId)
  }

  async deleteByDevice(deviceId: string): Promise<number> {
    const [result] = await pool.execute<ResultSetHeader>(
      'DELETE FROM redemptions WHERE device_id = ?',
      [deviceId]
    )
    return result.affectedRows
  }
}

export const redemptionRepository = new RedemptionRepository()
