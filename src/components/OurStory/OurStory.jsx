import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import fatherSonImg from '../../assets/branding/father-son.jpg';
import './OurStory.css';

export default function OurStory() {
  const { language, t } = useLanguage();

  return (
    <section id="our-story" className="our-story-section section-padding">
      <div className="container">
        <div className="story-card-wrapper">
          {/* Image Column - Strictly ONE static image, NO slider, NO auto-change */}
          <div className="story-image-column">
            <div className="story-image-frame">
              <img
                src={fatherSonImg}
                alt={language === 'ar' ? 'برام سو – في حب علي أبو علم' : 'Bram So – In loving memory of Ali Abu Alam'}
                className="story-fixed-photo"
                loading="lazy"
              />
              <div className="story-image-overlay">
                <span className="story-overlay-caption">
                  {t('ourStory.dedication')}
                </span>
              </div>
            </div>
            <div className="story-photo-tag">
              <span className="tag-heart">❤️</span>
              <span>{t('ourStory.photoTag')}</span>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="story-content-column">
            <div className="story-badge">
              <span className="badge-heart">❤️</span>
              <span>{t('ourStory.badge')}</span>
            </div>

            <h2 className="story-title">{t('ourStory.title')}</h2>

            <div className="story-dedication-box">
              <p className="dedication-text">
                "{t('ourStory.dedication')}"
              </p>
            </div>

            <div className="story-text-body">
              <p>{t('ourStory.paragraph1')}</p>
              <p>{t('ourStory.paragraph2')}</p>
              <p className="prayer-paragraph">{t('ourStory.paragraph3')}</p>
            </div>

            <div className="story-signature">
              <div className="signature-line"></div>
              <span className="signature-name">{t('ourStory.signOff')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
