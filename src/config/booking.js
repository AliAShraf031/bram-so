export const bookingConfig = {
  minAdvanceDays: 1, // Advance booking only: at least 1 day in advance (no same-day orders)
  maxAdvanceDays: 30, // Up to 30 days in advance
  availableTimeSlots: [
    { ar: '12:00 ظهراً - 02:00 ظهراً', en: '12:00 PM - 02:00 PM', value: '12:00 PM - 02:00 PM' },
    { ar: '02:00 ظهراً - 04:00 عصراً', en: '02:00 PM - 04:00 PM', value: '02:00 PM - 04:00 PM' },
    { ar: '04:00 عصراً - 06:00 مساءً', en: '04:00 PM - 06:00 PM', value: '04:00 PM - 06:00 PM' },
    { ar: '06:00 مساءً - 08:00 مساءً', en: '06:00 PM - 08:00 PM', value: '06:00 PM - 08:00 PM' },
    { ar: '08:00 مساءً - 10:00 مساءً', en: '08:00 PM - 10:00 PM', value: '08:00 PM - 10:00 PM' },
  ],
  deliveryNotice: {
    ar: 'رسوم التوصيل يتم تحديدها بواسطة المندوب وتُدفع له بشكل منفصل.',
    en: 'Delivery fees are determined by the courier and paid directly to them.',
  },
  pickupLocation: {
    ar: 'الاستلام من مقر برام سو – سيتم إرسال اللوكيشن الدقيق عبر واتساب',
    en: 'Pickup from Bram So – exact location link will be shared via WhatsApp',
  },
};
