import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { restaurant } from '../../config/restaurant';
import happinessBoxMain from '../../assets/products/happiness-box/main.jpg';
import cookiesMain from '../../assets/products/cookies/main.jpg';
import churroMeltOpen from '../../assets/products/churro-melt-cookies/image-2.jpg';
import miniPizzaMain from '../../assets/products/mini-pizza/main.jpg';
import browniesMain from '../../assets/products/brownies/main.jpg';
import './Hero.css';

const slidesData = [
  {
    image: happinessBoxMain,
    tagAr: 'الأكثر طلباً ❤️',
    tagEn: 'Most Popular ❤️',
    titleAr: 'بوكس السعادة المتكامل',
    titleEn: 'Signature Happiness Box',
    descAr: 'تيراميسو كريمي، براونيز فادج، كوكيز عملاق، وميني كوكيز مع صوص في بوكس واحد!',
    descEn: 'Creamy tiramisu, fudge brownies, giant cookie, and mini cookies with chocolate dip!',
    badgeAr: 'حلويات فاخرة',
    badgeEn: 'Gourmet Sweets',
  },
  {
    image: cookiesMain,
    tagAr: 'طازة وشهية ⭐',
    tagEn: 'Fresh & Delicious ⭐',
    titleAr: 'كوكيز تخطف القلب',
    titleEn: 'Heart-Stealing Cookies',
    descAr: 'طرية وغنية بقطع الشوكولاتة الفاخرة، مخبوزة مخصوص يوم استلامك.',
    descEn: 'Soft, rich in gourmet melted chocolate chips, baked fresh for your special day.',
    badgeAr: 'أعلى تقييم',
    badgeEn: 'Top Rated',
  },
  {
    image: churroMeltOpen,
    tagAr: 'ابتكار برام سو ✨',
    tagEn: 'Bram So Special ✨',
    titleAr: 'تشورو ميلت كوكيز',
    titleEn: 'Churro Melt Cookies',
    descAr: 'مغلّفة بالسكر والقرفة وتنفجر من الداخل بشوكولاتة ذائبة لا تُقاوم.',
    descEn: 'Cinnamon-sugar crust bursting from inside with irresistible melted chocolate.',
    badgeAr: 'تجربة فريدة',
    badgeEn: 'Unique Recipe',
  },
  {
    image: miniPizzaMain,
    tagAr: 'مخبوزات طازجة 🍕',
    tagEn: 'Fresh Bakery 🍕',
    titleAr: 'ميني بيتزا هشة وقطنية',
    titleEn: 'Fluffy Mini Pizzas',
    descAr: 'عجينة ذهبية هشة مع خلطة الجبن الغنية والزيتون، مثالية لكل المناسبات.',
    descEn: 'Fluffy golden dough with rich savory cheese and olives for every gathering.',
    badgeAr: 'مخبوزات يومية',
    badgeEn: 'Daily Bakery',
  },
  {
    image: browniesMain,
    tagAr: 'عشاق الشوكولاتة 🍫',
    tagEn: 'Chocolate Lovers 🍫',
    titleAr: 'براونيز فادج غنية وذايبة',
    titleEn: 'Decadent Fudge Brownies',
    descAr: 'قوام فادجي ناعم وطعم شوكولاتة مركز يذوب في كل لقمة.',
    descEn: 'Deep, rich chocolate fudge texture that melts instantly in every bite.',
    badgeAr: 'شوكولاتة بلجيكية',
    badgeEn: 'Belgian Chocolate',
  },
];

export default function Hero({ onOrderClick }) {
  const { language, t, isRTL } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  const scrollToMenu = (e) => {
    e.preventDefault();
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderNow = (e) => {
    e.preventDefault();
    if (onOrderClick) {
      onOrderClick();
    } else {
      scrollToMenu(e);
    }
  };

  const activeSlide = slidesData[currentSlide];

  return (
    <section
      id="home"
      className="hero-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero Showcase"
    >
      <div className="hero-background-decor">
        <div className="decor-circle decor-1"></div>
        <div className="decor-circle decor-2"></div>
      </div>

      <div className="container hero-container">
        {/* Text & Content Column */}
        <div className="hero-content">
          <div className="hero-badge">
            <span>{t('hero.badge')}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-main">برام سو</span>
            <span className="hero-title-sep"> – </span>
            <span className="hero-title-sub">Bram So</span>
          </h1>

          <p className="hero-slogan">
            "{restaurant.slogan[language]}"
          </p>

          <p className="hero-description">
            {t('hero.subtitle')}
          </p>

          <div className="hero-actions">
            <a href="#menu" className="btn-primary hero-btn-order" onClick={handleOrderNow}>
              <span className="btn-icon">🛍️</span>
              <span>{t('hero.ctaOrder')}</span>
            </a>
            <a href="#menu" className="btn-secondary hero-btn-menu" onClick={scrollToMenu}>
              <span>{t('hero.ctaMenu')}</span>
              <span className="arrow-icon">{isRTL ? '←' : '→'}</span>
            </a>
          </div>

          {/* Value propositions */}
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-icon">📅</span>
              <span className="feature-text">{t('hero.feature1')}</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🍫</span>
              <span className="feature-text">{t('hero.feature2')}</span>
            </div>
            <div className="feature-item">
              <span className="feature-icon">🎁</span>
              <span className="feature-text">{t('hero.feature3')}</span>
            </div>
          </div>
        </div>

        {/* Product Slider Showcase Column */}
        <div className="hero-slider-wrap">
          <div className="hero-slider-card">
            {/* Image Slider */}
            <div className="slider-image-viewport">
              {slidesData.map((slide, index) => (
                <div
                  key={index}
                  className={`slider-slide ${index === currentSlide ? 'is-active' : ''}`}
                  aria-hidden={index !== currentSlide}
                >
                  <img
                    src={slide.image}
                    alt={language === 'ar' ? slide.titleAr : slide.titleEn}
                    className="slider-img"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  <div className="slide-tag">
                    {language === 'ar' ? slide.tagAr : slide.tagEn}
                  </div>
                </div>
              ))}

              {/* Slider Controls */}
              <button
                type="button"
                className="slider-nav-btn prev-btn"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                type="button"
                className="slider-nav-btn next-btn"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>

            {/* Slide Caption Box */}
            <div className="slider-caption">
              <div className="caption-header">
                <h3 className="caption-title">
                  {language === 'ar' ? activeSlide.titleAr : activeSlide.titleEn}
                </h3>
                <span className="caption-badge">
                  {language === 'ar' ? activeSlide.badgeAr : activeSlide.badgeEn}
                </span>
              </div>
              <p className="caption-desc">
                {language === 'ar' ? activeSlide.descAr : activeSlide.descEn}
              </p>

              {/* Dots Indicators */}
              <div className="slider-dots" role="tablist">
                {slidesData.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    className={`slider-dot ${index === currentSlide ? 'is-active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    role="tab"
                    aria-selected={index === currentSlide}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
