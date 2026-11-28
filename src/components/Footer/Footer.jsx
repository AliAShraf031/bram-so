import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { restaurant } from '../../config/restaurant';
import logoImg from '../../assets/branding/logo.png';
import WhatsAppIcon from '../common/WhatsAppIcon';
import { FacebookIcon, InstagramIcon, TikTokIcon } from '../common/SocialIcons';
import './Footer.css';

export default function Footer({ onNavClick }) {
  const { language, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const scrollTo = (e, id) => {
    e.preventDefault();
    if (onNavClick) {
      onNavClick();
    }
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info Column */}
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <img src={logoImg} alt="Bram So" className="footer-logo" width="60" height="60" />
              <div>
                <h3 className="footer-brand-name">برام سو – Bram So</h3>
                <span className="footer-brand-slogan">{restaurant.slogan[language]}</span>
              </div>
            </div>
            <p className="footer-about-text">{t('footer.aboutText')}</p>

            {/* Official Social Media links */}
            <div className="footer-social-links">
              <a
                href={restaurant.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn facebook-btn"
                aria-label="Facebook"
                title="Facebook"
              >
                <FacebookIcon size={20} />
              </a>
              <a
                href={restaurant.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn tiktok-btn"
                aria-label="TikTok"
                title="TikTok"
              >
                <TikTokIcon size={20} />
              </a>
              <a
                href={restaurant.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn instagram-btn"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">{t('footer.quickLinks')}</h4>
            <ul className="footer-nav-list">
              <li>
                <a href="#home" onClick={(e) => scrollTo(e, 'home')}>
                  {t('nav.home')}
                </a>
              </li>
              <li>
                <a href="#menu" onClick={(e) => scrollTo(e, 'menu')}>
                  {t('nav.menu')}
                </a>
              </li>
              <li>
                <a href="#our-story" onClick={(e) => scrollTo(e, 'our-story')}>
                  {t('nav.ourStory')}
                </a>
              </li>
              <li>
                <a href="#reviews" onClick={(e) => scrollTo(e, 'reviews')}>
                  {t('nav.reviews')}
                </a>
              </li>
              <li>
                <a href="#faq" onClick={(e) => scrollTo(e, 'faq')}>
                  {t('nav.faq')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-contact-col">
            <h4 className="footer-col-title">{t('footer.contactTitle')}</h4>
            <div className="footer-contact-items">
              <a
                href={`https://wa.me/${restaurant.whatsappFull}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-whatsapp-card"
              >
                <WhatsAppIcon size={28} className="wa-bubble-icon" />
                <div>
                  <span className="wa-label">{t('footer.whatsappText')}</span>
                  <span className="wa-num">{restaurant.whatsapp}</span>
                </div>
              </a>

              <div className="footer-info-row">
                <span className="info-icon">📍</span>
                <span>{restaurant.address[language]}</span>
              </div>

              <div className="footer-info-row">
                <span className="info-icon">⏰</span>
                <span>{restaurant.workingHours[language]}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tribute & Copyright Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-prayer">
            <span>{t('footer.prayer')}</span>
          </div>
          <div className="footer-copyright">
            <span>{t('footer.rights')} {currentYear}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
