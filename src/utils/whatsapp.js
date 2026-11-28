import { restaurant } from '../config/restaurant';
import { paymentConfig } from '../config/payment';

export function generateWhatsAppMessage(orderData) {
  const {
    items = [],
    customerName = '',
    phone = '',
    orderType = 'delivery', // 'delivery' | 'pickup'
    area = '',
    address = '',
    deliveryInstructions = '',
    bookingDate = '',
    receivingTime = '',
    notes = '',
    subtotal = 0,
    deposit = 0,
    remaining = 0,
  } = orderData;

  const isDelivery = orderType === 'delivery';

  let msg = `✨ *طلب حجز جديد من برام سو – Bram So* ✨\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;

  // Customer info
  msg += `👤 *بيانات العميل:*\n`;
  msg += `• الاسم: ${customerName}\n`;
  msg += `• رقم الهاتف: ${phone}\n`;
  msg += `• نوع الطلب: ${isDelivery ? '🚗 توصيل للمنزل' : '📍 استلام في مكان محدد'}\n\n`;

  // Delivery / Pickup Details
  msg += `📅 *موعد الاستلام والحجز:*\n`;
  msg += `• تاريخ الاستلام: ${bookingDate}\n`;
  msg += `• توقيت الاستلام: ${receivingTime}\n`;

  if (isDelivery) {
    msg += `• المنطقة / المحافظة: ${area}\n`;
    msg += `• العنوان بالتفصيل: ${address}\n`;
    if (deliveryInstructions) {
      msg += `• تعليمات التوصيل: ${deliveryInstructions}\n`;
    }
  } else {
    msg += `• طريقة الاستلام: 📍 استلام في مكان محدد\n`;
  }
  msg += `\n`;

  // Products
  msg += `📦 *تفاصيل المنتجات:*\n`;
  msg += `─────────────────────\n`;

  items.forEach((item, index) => {
    msg += `${index + 1}) *${item.nameAr || item.name}*\n`;
    if (item.selectedSize) {
      msg += `   ▫️ الحجم: ${item.selectedSize.nameAr || item.selectedSize.name}\n`;
    }
    if (item.pieces) {
      msg += `   ▫️ عدد القطع: ${typeof item.pieces === 'object' ? item.pieces.ar : item.pieces} قطعة\n`;
    }
    if (item.selectedBaseSauce) {
      msg += `   ▫️ صوص التحضير الأساسي: *${item.selectedBaseSauce.nameAr || item.selectedBaseSauce.name}*\n`;
    }
    msg += `   ▫️ الكمية: ${item.quantity} بوكس\n`;

    if (item.selectedSauces && item.selectedSauces.length > 0) {
      const saucesNames = item.selectedSauces.map((s) => s.nameAr || s.name).join('، ');
      msg += `   ▫️ صوصات إضافية: ${saucesNames}\n`;
    }

    if (item.selectedAddons && item.selectedAddons.length > 0) {
      const addonsNames = item.selectedAddons.map((a) => a.nameAr || a.name).join('، ');
      msg += `   ▫️ الإضافات: ${addonsNames}\n`;
    }

    const itemPrice = (item.unitPrice || item.price) * item.quantity;
    msg += `   ▫️ السعر: ${itemPrice} ج.م\n\n`;
  });

  // Financial summary
  msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `💰 *الحساب والمدفوعات:*\n`;
  msg += `• إجمالي منتجات الطلب: *${subtotal} ج.م*\n`;
  msg += `• العربون المطلوب (${Math.round(paymentConfig.depositPercentage * 100)}% عبر InstaPay / المحفظة): *${deposit} ج.م*\n`;
  msg += `• المتبقي عند الاستلام: *${remaining} ج.م*\n`;
  msg += `• طريقة دفع العربون: InstaPay أو المحفظة الإلكترونية\n`;

  if (isDelivery) {
    msg += `\n⚠️ *ملاحظة التوصيل:* رسوم التوصيل يحددها المندوب وتُدفع له بشكل منفصل.\n`;
  }

  if (notes) {
    msg += `\n📝 *ملاحظات إضافية:*\n${notes}\n`;
  }

  msg += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `📸 *هام لتأكيد الحجز:*\n`;
  msg += `برجاء إرسال صورة / لقطة شاشة تحويل العربون (InstaPay / المحفظة) هنا في المحادثة لتأكيد الحجز فوراً.\n\n`;
  msg += `برام سو – حلاوة كل يوم وطعم معمول بحب ❤️`;

  return msg;
}

export function openWhatsApp(message) {
  const encoded = encodeURIComponent(message);
  const url = `https://wa.me/${restaurant.whatsappFull}?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
