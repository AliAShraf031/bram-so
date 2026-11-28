import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import './AnnouncementBar.css';

export default function AnnouncementBar() {
  const { t } = useLanguage();
  const message = t('announcement');

  // Repeat message multiple times to create a seamless infinite marquee loop
  const items = Array(8).fill(message);

  return (
    <div className="announcement-bar" role="region" aria-label="Announcement">
      <div className="marquee-wrapper">
        <div className="marquee-content">
          {items.map((text, idx) => (
            <span key={`a-${idx}`} className="marquee-item">
              <span className="marquee-heart">❤️</span>
              <span className="marquee-text">{text}</span>
              <span className="marquee-dot">✦</span>
            </span>
          ))}
        </div>
        {/* Duplicate track for seamless infinite repetition without jumping */}
        <div className="marquee-content marquee-duplicate" aria-hidden="true">
          {items.map((text, idx) => (
            <span key={`b-${idx}`} className="marquee-item">
              <span className="marquee-heart">❤️</span>
              <span className="marquee-text">{text}</span>
              <span className="marquee-dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
