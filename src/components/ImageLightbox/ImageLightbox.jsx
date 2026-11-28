import React, { useEffect } from 'react';
import './ImageLightbox.css';

export default function ImageLightbox({ imageSrc, altText, onClose }) {
  useEffect(() => {
    if (!imageSrc) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [imageSrc, onClose]);

  if (!imageSrc) return null;

  return (
    <div className="lightbox-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Close image preview"
        >
          ✕
        </button>
        <img src={imageSrc} alt={altText || 'معاينة الصورة'} className="lightbox-img" />
        {altText && <div className="lightbox-caption">{altText}</div>}
      </div>
    </div>
  );
}
