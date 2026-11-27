const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

/** 1499 → "$1,499" */
export const formatPrice = (value: number): string => usd.format(value)

/** 3 → "03" */
export const padIndex = (index: number): string => String(index).padStart(2, '0')
