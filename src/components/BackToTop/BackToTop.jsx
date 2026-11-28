import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './BackToTop.css';

export default function BackToTop() {
  const { t, isRTL } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      className={`back-to-top-btn ${isRTL ? 'pos-rtl' : 'pos-ltr'}`}
      onClick={scrollToTop}
      aria-label={t('floating.backToTop')}
      title={t('floating.backToTop')}
    >
      <span className="arrow-up">▲</span>
    </button>
  );
}
