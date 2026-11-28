import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import './ProductCard.css';

export default function ProductCard({ product, onViewDetails }) {
  const { language, t } = useLanguage();
  const { addItem, openCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const mainImage = product.images?.[0] || '';
  const productName = language === 'ar' ? product.nameAr : product.nameEn;
  const productDesc = language === 'ar' ? (product.shortDescriptionAr || product.descriptionAr) : (product.shortDescriptionEn || product.descriptionEn);

  const basePrice = product.sizes?.[0]?.price || product.price || 0;
  const piecesCount = product.sizes?.[0]?.pieces || product.pieces;

  const handleAddClick = (e) => {
    e.stopPropagation();
    // Open product modal so the customer selects the exact box size/pieces and sauce
    onViewDetails(product);
  };

  return (
    <article
      className="product-card"
      onClick={() => onViewDetails(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onViewDetails(product);
        }
      }}
      aria-label={`${productName} - ${formatPrice(basePrice, language)}`}
    >
      {/* Product Image Frame */}
      <div className="product-image-wrap">
        <img
          src={mainImage}
          alt={productName}
          className="product-card-img"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="product-badges">
          {product.bestSeller && (
            <span className="badge-best-seller">
              {t('product.bestSeller')}
            </span>
          )}
          {piecesCount && (
            <span className="badge-pieces">
              📦 {typeof piecesCount === 'number'
                ? `${piecesCount} ${t('product.pieces')}`
                : typeof piecesCount === 'object'
                ? language === 'ar'
                  ? piecesCount.ar
                  : piecesCount.en
                : piecesCount}
            </span>
          )}
        </div>

        {/* Multiple sizes indicator if available */}
        {product.sizes && product.sizes.length > 1 && (
          <div className="badge-sizes-hint">
            <span>+{product.sizes.length} {t('product.moreSizes')}</span>
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="product-card-body">
        <div className="product-header-line">
          <h3 className="product-title">{productName}</h3>
        </div>

        <p className="product-short-desc">{productDesc}</p>

        {/* Price & Pieces Row */}
        <div className="product-meta-row">
          <div className="product-price-box">
            <span className="price-label">{t('product.price')}</span>
            <span className="price-value">
              {product.sizes && product.sizes.length > 1 && <span className="price-from">{t('product.startsFrom')} </span>}
              {formatPrice(basePrice, language)}
            </span>
          </div>

          <span className={`availability-badge ${product.available ? 'is-available' : 'is-unavailable'}`}>
            <span className="avail-dot"></span>
            {product.available ? t('product.available') : t('product.outOfStock')}
          </span>
        </div>

        {/* Card Actions */}
        <div className="product-card-actions">
          <button
            type="button"
            className="btn-card-details"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(product);
            }}
          >
            <span>{t('product.viewDetails')}</span>
          </button>

          <button
            type="button"
            className="btn-card-add"
            onClick={handleAddClick}
            disabled={!product.available}
            aria-label={`Select options and add ${productName} to cart`}
          >
            <span className="add-icon">🛒</span>
            <span>{product.sizes && product.sizes.length > 1 ? t('product.selectAndAdd') : t('product.addToCart')}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
