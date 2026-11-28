export const paymentConfig = {
  depositPercentage: 0.5, // 50% advance deposit required for booking
  methods: [
    { id: 'instapay', ar: 'إنستاباي (InstaPay)', en: 'InstaPay' },
    { id: 'wallet', ar: 'المحفظة الإلكترونية', en: 'E-Wallet' },
  ],
  account: {
    // 1. InstaPay by Name / IPA
    accountName: {
      ar: 'Bram So (سيتم إضافة الاسم قريباً)',
      en: 'Bram So (To be updated soon)',
      raw: 'Bram So',
    },
    instapayAddress: {
      ar: 'bramso@instapay (سيتم التحديث قريباً)',
      en: 'bramso@instapay (To be updated soon)',
      raw: 'bramso@instapay',
    },
    // 2. Phone number for InstaPay & Electronic Wallets
    phoneNumber: '01096164640',
  },
  instructions: {
    ar: [
      'قم بتحويل مبلغ العربون (50% من إجمالي الطلب) عبر InstaPay أو المحفظة الإلكترونية.',
      'احفظ إشعار أو لقطة شاشة لعملية التحويل الناجحة.',
      'اضغط على زر "إرسال الطلب عبر واتساب" وأرسل لقطة الشاشة في نفس المحادثة لتأكيد الحجز.',
      'المبلغ المتبقي (50%) يتم سداده عند استلام الطلب.',
    ],
    en: [
      'Transfer the deposit (50% of the total) using InstaPay or your E-Wallet.',
      'Take a screenshot of the successful payment receipt.',
      'Click "Send Order via WhatsApp" and send the receipt screenshot to confirm.',
      'The remaining balance (50%) will be paid upon order receipt.',
    ],
  },
};
