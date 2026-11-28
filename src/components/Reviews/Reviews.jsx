import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { reviews } from '../../data/reviews';
import ImageLightbox from '../ImageLightbox/ImageLightbox';
import './Reviews.css';

export default function Reviews() {
  const { language, t, isRTL } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxImage, setLightboxImage] = useState(null);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const currentReview = reviews[currentIndex];

  return (
    <section id="reviews" className="reviews-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">💬 {t('sections.reviewsTitle')}</span>
          <h2>{t('sections.reviewsTitle')}</h2>
          <p>{t('sections.reviewsSubtitle')}</p>
        </div>

        {/* Carousel Showcase */}
        <div className="reviews-carousel-wrapper">
          <div className="review-active-card">
            {/* Screenshot Column (Clickable for full lightbox) */}
            <div
              className="review-screenshot-box"
              onClick={() =>
                setLightboxImage({
                  src: currentReview.image,
                  title: language === 'ar' ? currentReview.nameAr : currentReview.nameEn,
                })
              }
              title={language === 'ar' ? 'اضغط لتكبير صورة المحادثة' : 'Click to enlarge screenshot'}
              aria-label={language === 'ar' ? 'اضغط لتكبير صورة المحادثة' : 'Click to enlarge screenshot'}
              role="button"
              tabIndex={0}
            >
              <img
                src={currentReview.image}
                alt={language === 'ar' ? currentReview.nameAr : currentReview.nameEn}
                className="review-screenshot-img"
              />
              <div className="zoom-hint-overlay">
                <span className="zoom-icon">🔍</span>
                <span className="zoom-text">تكبير المعاينة</span>
              </div>
            </div>

            {/* Testimonial Quote Column */}
            <div className="review-text-column">
              <div className="review-top-meta">
                <div className="review-stars" aria-label={`Rating: ${currentReview.rating} out of 5 stars`}>
                  {'★'.repeat(currentReview.rating)}
                </div>
                <span className="review-badge-tag">
                  {language === 'ar' ? currentReview.badgeAr : currentReview.badgeEn}
                </span>
              </div>

              <blockquote className="review-quote">
                "{language === 'ar' ? currentReview.textAr : currentReview.textEn}"
              </blockquote>

              <div className="review-author-info">
                <div className="author-avatar">
                  <span>{(language === 'ar' ? currentReview.nameAr : currentReview.nameEn).charAt(0)}</span>
                </div>
                <div className="author-text">
                  <h4 className="author-name">
                    {language === 'ar' ? currentReview.nameAr : currentReview.nameEn}
                  </h4>
                  <span className="author-date">
                    {language === 'ar' ? currentReview.dateAr : currentReview.dateEn}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Controls */}
          <div className="reviews-controls-row">
            <button
              type="button"
              className="review-nav-btn prev-btn"
              onClick={isRTL ? nextReview : prevReview}
              aria-label="Previous review"
            >
              {isRTL ? '→' : '←'}
            </button>

            <div className="review-dots">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`review-dot ${index === currentIndex ? 'is-active' : ''}`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to review ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="review-nav-btn next-btn"
              onClick={isRTL ? prevReview : nextReview}
              aria-label="Next review"
            >
              {isRTL ? '←' : '→'}
            </button>
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxImage && (
          <ImageLightbox
            imageSrc={lightboxImage.src}
            altText={lightboxImage.title}
            onClose={() => setLightboxImage(null)}
          />
        )}
      </div>
    </section>
  );
}
