import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { restaurant } from '../../config/restaurant';
import WhatsAppIcon from '../common/WhatsAppIcon';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  const { t, isRTL } = useLanguage();

  const handleClick = (e) => {
    e.preventDefault();
    const defaultMsg = encodeURIComponent(
      'مرحباً برام سو! أرغب في الاستفسار عن المنيو والحجز المسبق 🍰❤️'
    );
    window.open(`https://wa.me/${restaurant.whatsappFull}?text=${defaultMsg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <a
      href={`https://wa.me/${restaurant.whatsappFull}`}
      className={`floating-wa-btn ${isRTL ? 'pos-rtl' : 'pos-ltr'}`}
      onClick={handleClick}
      aria-label={t('floating.whatsappTooltip')}
      title={t('floating.whatsappTooltip')}
    >
      <span className="wa-pulse-ring"></span>
      <span className="wa-pulse-ring-2"></span>
      <span className="wa-btn-icon-wrap">
        <WhatsAppIcon size={32} />
      </span>
      <span className="wa-btn-tooltip">{t('floating.whatsappTooltip')}</span>
    </a>
  );
}
