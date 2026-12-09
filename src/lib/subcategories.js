export function normalizeSubcategory(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('id-ID')
}

export function formatSubcategoryLabel(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => word.charAt(0).toLocaleUpperCase('id-ID') + word.slice(1).toLocaleLowerCase('id-ID'))
    .join(' ')
}

export function getUniqueSubcategories(products) {
  const subcategories = new Map()

  for (const product of products) {
    const value = normalizeSubcategory(product.subcategory)
    if (value && !subcategories.has(value)) {
      subcategories.set(value, formatSubcategoryLabel(product.subcategory))
    }
  }

  return [...subcategories].map(([value, label]) => ({ value, label }))
}
