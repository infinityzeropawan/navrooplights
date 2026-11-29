const cache = new Map();
export function formatPrice(value, currency = 'USD') {
  if (!cache.has(currency)) {
    cache.set(currency, new Intl.NumberFormat(undefined, { style: 'currency', currency, maximumFractionDigits: 0 }));
  }
  return cache.get(currency).format(value);
}
