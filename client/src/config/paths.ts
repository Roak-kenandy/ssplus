/** Public scan route prefix — opaque token only, no prize names */
export const SCAN_ROUTE = '/r'

/** Admin panel path — change via VITE_ADMIN_PATH before deploy */
export const ADMIN_ROUTE = `/${import.meta.env.VITE_ADMIN_PATH || 'ss-mgmt-7k2p9x4'}`

export function buildScanUrl(origin: string, scanToken: string): string {
  return `${origin}${SCAN_ROUTE}/${scanToken}`
}
