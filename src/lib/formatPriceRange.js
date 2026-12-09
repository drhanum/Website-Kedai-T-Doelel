export function formatPriceRange(product) {
  const minimum = product.price_min
  const maximum = product.price_max
  const formatPrice = (value) => {
    const amount = Number(value)
    return Number.isFinite(amount) ? `Rp ${amount.toLocaleString('id-ID')}` : String(value ?? '')
  }

  if (minimum == null && maximum == null) {
    const legacyPrice = Number(product.price)
    return Number.isFinite(legacyPrice) && legacyPrice > 0
      ? formatPrice(legacyPrice)
      : 'Hubungi untuk harga'
  }

  if (minimum == null) return `Hingga ${formatPrice(maximum)}`
  if (maximum == null) return `Mulai ${formatPrice(minimum)}`
  if (Number(minimum) === Number(maximum)) return formatPrice(minimum)

  const minimumLabel = formatPrice(minimum)
  return `${minimumLabel} - ${formatPrice(maximum)}`
}
