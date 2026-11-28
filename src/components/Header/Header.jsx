import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { restaurant } from '../../config/restaurant';
import logoImg from '../../assets/branding/logo.png';
import WhatsAppIcon from '../common/WhatsAppIcon';
import './Header.css';

export default function Header({ onOpenCart, onNavClick }) {
  const { language, toggleLanguage, t, isRTL } = useLanguage();
  const { itemCount, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    closeMobileMenu();
    if (onNavClick) {
      onNavClick();
    }
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        {/* Brand Logo & Name */}
        <a
          href="#home"
          className="header-brand"
          onClick={(e) => scrollToSection(e, 'home')}
          aria-label={restaurant.name[language]}
        >
          <img
            src={logoImg}
            alt="Bram So Logo"
            className="header-logo"
            width="56"
            height="56"
          />
          <div className="brand-text">
            <span className="brand-title">برام سو</span>
            <span className="brand-subtitle">BRAM SO</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <a href="#home" onClick={(e) => scrollToSection(e, 'home')}>
            {t('nav.home')}
          </a>
          <a href="#menu" onClick={(e) => scrollToSection(e, 'menu')}>
            {t('nav.menu')}
          </a>
          <a href="#our-story" onClick={(e) => scrollToSection(e, 'our-story')}>
            {t('nav.ourStory')}
          </a>
          <a href="#reviews" onClick={(e) => scrollToSection(e, 'reviews')}>
            {t('nav.reviews')}
          </a>
          <a href="#faq" onClick={(e) => scrollToSection(e, 'faq')}>
            {t('nav.faq')}
          </a>
          <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>
            {t('nav.contact')}
          </a>
        </nav>

        {/* Header Actions (Language switch + Cart button + Mobile trigger) */}
        <div className="header-actions">
          {/* Language Switcher */}
          <button
            type="button"
            className="lang-toggle-btn"
            onClick={toggleLanguage}
            title={language === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
            aria-label="Toggle language"
          >
            <span className="lang-icon">🌐</span>
            <span className="lang-text">{language === 'ar' ? 'English' : 'عربي'}</span>
          </button>

          {/* Cart Icon Button */}
          <button
            type="button"
            className="header-cart-btn"
            onClick={openCart}
            aria-label={t('cart.title')}
          >
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span className="cart-badge" key={itemCount}>
              {itemCount}
            </span>
          </button>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            className={`mobile-menu-trigger ${mobileMenuOpen ? 'is-active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation rendered via Portal to escape header backdrop-filter */}
      {typeof document !== 'undefined' &&
        createPortal(
          <>
            <div
              className={`mobile-menu-overlay ${mobileMenuOpen ? 'is-open' : ''}`}
              onClick={closeMobileMenu}
              aria-hidden="true"
            />

            <div
              className={`mobile-menu-drawer ${mobileMenuOpen ? 'is-open' : ''} ${isRTL ? 'dir-rtl' : 'dir-ltr'}`}
              data-drawer="mobile-nav"
              role="dialog"
              aria-label="Mobile Navigation"
            >
              <div className="drawer-header">
                <div className="drawer-brand">
                  <img src={logoImg} alt="Bram So" width="40" height="40" />
                  <div>
                    <div className="drawer-title">برام سو – Bram So</div>
                    <div className="drawer-subtitle">{restaurant.slogan[language]}</div>
                  </div>
                </div>
                <button
                  type="button"
                  className="drawer-close-btn"
                  data-action="close-mobile-nav"
                  onClick={closeMobileMenu}
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              <nav className="mobile-nav-links">
                <a href="#home" onClick={(e) => scrollToSection(e, 'home')}>
                  <span className="nav-icon">🏠</span>
                  <span>{t('nav.home')}</span>
                </a>
                <a href="#menu" onClick={(e) => scrollToSection(e, 'menu')}>
                  <span className="nav-icon">🍰</span>
                  <span>{t('nav.menu')}</span>
                </a>
                <a href="#our-story" onClick={(e) => scrollToSection(e, 'our-story')}>
                  <span className="nav-icon">❤️</span>
                  <span>{t('nav.ourStory')}</span>
                </a>
                <a href="#reviews" onClick={(e) => scrollToSection(e, 'reviews')}>
                  <span className="nav-icon">⭐</span>
                  <span>{t('nav.reviews')}</span>
                </a>
                <a href="#faq" onClick={(e) => scrollToSection(e, 'faq')}>
                  <span className="nav-icon">❓</span>
                  <span>{t('nav.faq')}</span>
                </a>
                <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>
                  <span className="nav-icon">📞</span>
                  <span>{t('nav.contact')}</span>
                </a>
              </nav>

              <div className="drawer-footer">
                <button
                  type="button"
                  className="drawer-lang-btn"
                  onClick={() => {
                    toggleLanguage();
                    closeMobileMenu();
                  }}
                >
                  <span>🌐 {language === 'ar' ? 'English Website' : 'الموقع باللغة العربية'}</span>
                </button>

                <a
                  href={`https://wa.me/${restaurant.whatsappFull}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-whatsapp-btn"
                >
                  <WhatsAppIcon size={20} />
                  <span>تواصل واتساب: {restaurant.whatsapp}</span>
                </a>
              </div>
            </div>
          </>,
          document.body
        )}
    </header>
  );
}
