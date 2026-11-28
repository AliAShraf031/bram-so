import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { restaurant } from '../../config/restaurant';
import WhatsAppIcon from '../common/WhatsAppIcon';
import './PartyOrders.css';

export default function PartyOrders() {
  const { language, t, isRTL } = useLanguage();

  const handleCateringWhatsApp = () => {
    const message = encodeURIComponent(
      'مرحباً برام سو! 🎉 أرغب في الاستفسار والترتيب لطلب حفل / مناسبة خاصة (أعياد ميلاد، خطوبة، تجمعات عائلية أو شركات) 🎂✨'
    );
    window.open(`https://wa.me/${restaurant.whatsappFull}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="party-orders" className="party-orders-section">
      <div className="container">
        <div className="party-orders-card">
          <div className="party-decor-blob"></div>

          <div className="party-content">
            <span className="party-badge">🎉 {language === 'ar' ? 'حفلات ومناسبات خاصة' : 'Events & Celebrations'}</span>
            <h2 className="party-title">
              {language === 'ar'
                ? 'جاهزون لمشاركتكم أحلى اللحظات في كل مناسبة!'
                : 'Ready to Sweeten Your Most Cherished Celebrations!'}
            </h2>
            <p className="party-description">
              {language === 'ar'
                ? 'نوفر بوكسات مخصصة وضيافة حلويات ومخبوزات فاخرة للأفراح، الخطوبات، أعياد الميلاد، والاجتماعات العائلية وشركاتكم بأحجام وتنسيقات خاصة تناسب جميع أعداد ضيوفكم.'
                : 'Custom dessert boxes and premium bakery catering for weddings, engagements, birthdays, and corporate gatherings with tailored quantities and packaging.'}
            </p>

            <div className="party-perks-row">
              <div className="perk-pill">
                <span>🎂</span>
                <span>{language === 'ar' ? 'أعياد ميلاد وخطوبة' : 'Birthdays & Engagements'}</span>
              </div>
              <div className="perk-pill">
                <span>🎁</span>
                <span>{language === 'ar' ? 'بوكسات ضيافة وهدايا' : 'Hospitality Gift Boxes'}</span>
              </div>
              <div className="perk-pill">
                <span>✨</span>
                <span>{language === 'ar' ? 'تنسيقات كميات خاصة' : 'Custom Bulk Orders'}</span>
              </div>
            </div>
          </div>

          <div className="party-action-box">
            <div className="party-cta-card">
              <span className="cta-sparkle">✨</span>
              <h3 className="cta-headline">
                {language === 'ar' ? 'رتّب مناسبتك معنا بكل سهولة' : 'Plan Your Event With Us'}
              </h3>
              <p className="cta-sub">
                {language === 'ar'
                  ? 'تحدث معنا مباشرة لمناقشة الأعداد والخيارات والتوصيل لمناسبتك'
                  : 'Contact us directly to discuss quantities, options & delivery'}
              </p>
              <button
                type="button"
                className="btn-primary party-whatsapp-btn"
                onClick={handleCateringWhatsApp}
              >
                <WhatsAppIcon size={20} />
                <span>{language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
