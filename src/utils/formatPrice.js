export function formatPrice(price, language = 'ar') {
  const num = Number(price) || 0;
  if (language === 'ar') {
    return `${num.toLocaleString('ar-EG')}\u00A0ج.م`;
  }
  return `${num.toLocaleString('en-US')}\u00A0EGP`;
}
