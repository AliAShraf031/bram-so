export function formatPrice(price, language = 'ar') {
  const num = Number(price) || 0;
  if (language === 'ar') {
    return `${num.toLocaleString('ar-EG')} ج.م`;
  }
  return `${num.toLocaleString('en-US')} EGP`;
}
