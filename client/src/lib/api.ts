const API_BASE = import.meta.env.VITE_API_URL ?? '/api/v1'
const ADMIN_KEY = import.meta.env.VITE_ADMIN_API_KEY ?? ''

interface ApiErrorBody {
  success: false
  error: { code?: string; message: string }
}

interface ApiSuccess<T> {
  success: true
  data: T
}

export class ApiClientError extends Error {
  statusCode: number
  code?: string

  constructor(message: string, statusCode: number, code?: string) {
    super(message)
    this.name = 'ApiClientError'
    this.statusCode = statusCode
    this.code = code
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  const body = await res.json()

  if (!res.ok || !body.success) {
    const err = body as ApiErrorBody
    throw new ApiClientError(
      err.error?.message ?? 'Request failed',
      res.status,
      err.error?.code
    )
  }

  return (body as ApiSuccess<T>).data
}

export const api = {
  health: () => request<{ status: string; database: string }>('/health'),

  scan: (prizeId: string, deviceId: string) =>
    request<{
      status: 'active' | 'already_redeemed' | 'claimed'
      record?: {
        prizeId: string
        deviceId: string
        couponCode: string
        redeemedAt: string
        claimed: boolean
        claimedAt: string | null
      }
    }>('/redemptions/scan', {
      method: 'POST',
      body: JSON.stringify({ prizeId, deviceId }),
    }),

  claim: (prizeId: string, deviceId: string) =>
    request<{ record: {
      prizeId: string
      deviceId: string
      couponCode: string
      redeemedAt: string
      claimed: boolean
      claimedAt: string | null
    } }>('/redemptions/claim', {
      method: 'POST',
      body: JSON.stringify({ prizeId, deviceId }),
    }),

  resetDevice: (deviceId: string) =>
    request<{ deleted: number }>('/redemptions/reset', {
      method: 'POST',
      headers: { 'X-Admin-Key': ADMIN_KEY },
      body: JSON.stringify({ deviceId }),
    }),
}
