export function generateCouponCode(prizeId: string): string {
  const prefix = prizeId
    .split('-')
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
    .slice(0, 4)

  const segment = () =>
    Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()

  return `SSP-${prefix}-${segment()}-${segment()}`
}
