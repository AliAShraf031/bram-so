import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/formatPrice';
import './ProductModal.css';

export default function ProductModal({ product, onClose, onSelectProduct }) {
  const { language, t, isRTL } = useLanguage();
  const { addItem, openCart } = useCart();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(() => product.sizes?.[0] || null);
  const [selectedBaseSauce, setSelectedBaseSauce] = useState(() => {
    return product.hasBaseSauce && product.baseSauces?.[0] ? product.baseSauces[0] : null;
  });
  const [baseSauceError, setBaseSauceError] = useState(false);
  const [selectedSauces, setSelectedSauces] = useState([]);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [showAddedSuccess, setShowAddedSuccess] = useState(false);

  // Reset state when product changes
  useEffect(() => {
    setSelectedImageIndex(0);
    setSelectedSize(product.sizes?.[0] || null);
    setSelectedBaseSauce(product.hasBaseSauce && product.baseSauces?.[0] ? product.baseSauces[0] : null);
    setBaseSauceError(false);
    setSelectedSauces([]);
    setSelectedAddons([]);
    setQuantity(1);
    setShowAddedSuccess(false);
  }, [product]);

  // Lock body scroll when modal is active & handle ESC key
  useEffect(() => {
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
  }, [onClose]);

  if (!product) return null;

  const productName = language === 'ar' ? product.nameAr : product.nameEn;
  const productDescription = language === 'ar' ? product.descriptionAr : product.descriptionEn;
  const images = product.images && product.images.length > 0 ? product.images : [];

  // Toggle Sauce
  const handleToggleSauce = (sauce) => {
    setSelectedSauces((prev) => {
      const exists = prev.some((s) => s.id === sauce.id);
      if (exists) {
        return prev.filter((s) => s.id !== sauce.id);
      }
      return [...prev, sauce];
    });
  };

  // Toggle Addon
  const handleToggleAddon = (addon) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) {
        return prev.filter((a) => a.id !== addon.id);
      }
      return [...prev, addon];
    });
  };

  // Calculate prices
  const basePrice = selectedSize ? selectedSize.price : (product.price || 0);
  const saucesTotal = selectedSauces.reduce((acc, s) => acc + (s.price || 0), 0);
  const addonsTotal = selectedAddons.reduce((acc, a) => acc + (a.price || 0), 0);
  const unitPrice = basePrice + saucesTotal + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const currentPieces = selectedSize?.pieces || product.pieces;

  // Add to cart
  const handleAddToCart = () => {
    if (product.hasBaseSauce && !selectedBaseSauce) {
      setBaseSauceError(true);
      return;
    }
    setBaseSauceError(false);

    addItem({
      product,
      quantity,
      selectedSize,
      selectedBaseSauce,
      selectedSauces,
      selectedAddons,
    });

    setShowAddedSuccess(true);
    setTimeout(() => {
      setShowAddedSuccess(false);
      onClose();
      openCart();
    }, 600);
  };

  // Related products
  const relatedList = (product.relatedProducts || [])
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="product-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="product-modal-container"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        {/* Close Button */}
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label={t('product.close')}
        >
          ✕
        </button>

        <div className="modal-content-grid">
          {/* Left Column: Image Gallery */}
          <div className="modal-gallery">
            <div className="modal-main-image-wrap">
              <img
                src={images[selectedImageIndex] || ''}
                alt={productName}
                className="modal-main-img"
              />
              {product.bestSeller && (
                <span className="modal-badge-bestseller">
                  {t('product.bestSeller')}
                </span>
              )}
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="modal-thumbnails">
                {images.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`thumb-btn ${idx === selectedImageIndex ? 'is-active' : ''}`}
                    onClick={() => setSelectedImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={imgSrc} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Options */}
          <div className="modal-info">
            <div className="modal-header">
              <span className="modal-category">
                {language === 'ar' ? product.category?.ar : product.category?.en}
              </span>
              <h2 className="modal-title">{productName}</h2>
              <div className="modal-price-tag">
                <span className="current-unit-price">{formatPrice(unitPrice, language)}</span>
                {currentPieces && (
                  <span className="modal-pieces-badge">
                    📦 {typeof currentPieces === 'number'
                      ? `${currentPieces} ${t('product.pieces')}`
                      : typeof currentPieces === 'object'
                      ? language === 'ar'
                        ? currentPieces.ar
                        : currentPieces.en
                      : currentPieces}
                  </span>
                )}
              </div>
            </div>

            <p className="modal-description">{productDescription}</p>

            {/* Fixed Box Guarantee Notice */}
            <div className="modal-fixed-box-notice">
              <span className="notice-icon">🔒</span>
              <span className="notice-text">{t('product.fixedBoxNotice')}</span>
            </div>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 1 && (
              <div className="modal-section-group">
                <label className="section-label">{t('product.selectSize')}</label>
                <div className="size-options-grid">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize?.id === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        className={`size-option-btn ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        <span className="size-name">
                          {language === 'ar' ? size.nameAr : size.nameEn}
                        </span>
                        <span className="size-price">{formatPrice(size.price, language)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Mandatory Base Preparation Sauce */}
            {product.hasBaseSauce && product.baseSauces && product.baseSauces.length > 0 && (
              <div className={`modal-section-group ${baseSauceError ? 'has-section-error' : ''}`}>
                <div className="section-label-with-tag">
                  <label className="section-label">{t('product.baseSauceTitle')}</label>
                  <span className="badge-required">مطلوب *</span>
                </div>
                {baseSauceError && (
                  <span className="section-error-msg">{t('product.baseSauceRequiredError')}</span>
                )}
                <div className="radio-options-grid">
                  {product.baseSauces.map((sauce) => {
                    const isSelected = selectedBaseSauce?.id === sauce.id;
                    return (
                      <button
                        key={sauce.id}
                        type="button"
                        className={`radio-card-btn ${isSelected ? 'is-selected' : ''}`}
                        onClick={() => {
                          setSelectedBaseSauce(sauce);
                          setBaseSauceError(false);
                        }}
                      >
                        <span className="radio-custom-dot"></span>
                        <span className="option-name">
                          {language === 'ar' ? sauce.nameAr : sauce.nameEn}
                        </span>
                        <span className="option-included-tag">
                          {language === 'ar' ? 'متاح' : 'Available'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Extra Dipping Sauces */}
            {((product.extraSauces && product.extraSauces.length > 0) || (product.sauces && product.sauces.length > 0)) && (
              <div className="modal-section-group">
                <label className="section-label">{t('product.availableSauces')}</label>
                <div className="options-checkbox-list">
                  {(product.extraSauces || product.sauces).map((sauce) => {
                    const isChecked = selectedSauces.some((s) => s.id === sauce.id);
                    return (
                      <label key={sauce.id} className={`checkbox-card ${isChecked ? 'is-checked' : ''}`}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleSauce(sauce)}
                        />
                        <span className="checkbox-custom"></span>
                        <span className="option-name">
                          {language === 'ar' ? sauce.nameAr : sauce.nameEn}
                        </span>
                        <span className="option-extra-price">+{formatPrice(sauce.price, language)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Optional Addons */}
            {product.addons && product.addons.length > 0 && (
              <div className="modal-section-group">
                <label className="section-label">{t('product.availableAddons')}</label>
                <div className="options-checkbox-list">
                  {product.addons.map((addon) => {
                    const isChecked = selectedAddons.some((a) => a.id === addon.id);
                    return (
                      <label key={addon.id} className={`checkbox-card ${isChecked ? 'is-checked' : ''}`}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleAddon(addon)}
                        />
                        <span className="checkbox-custom"></span>
                        <span className="option-name">
                          {language === 'ar' ? addon.nameAr : addon.nameEn}
                        </span>
                        <span className="option-extra-price">+{formatPrice(addon.price, language)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart Footer */}
            <div className="modal-action-footer">
              <div className="quantity-control-wrap">
                <span className="qty-label">{t('product.quantity')}</span>
                <div className="qty-stepper">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="qty-number">{quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                className={`modal-submit-add-btn ${showAddedSuccess ? 'is-success' : ''}`}
                onClick={handleAddToCart}
                disabled={!product.available}
              >
                {showAddedSuccess ? (
                  <span>✓ {t('product.addedToCart')}</span>
                ) : (
                  <>
                    <span className="btn-cart-icon">🛒</span>
                    <span>{t('product.addToCart')}</span>
                    <span className="btn-price-separator">•</span>
                    <span className="btn-total-price">{formatPrice(totalPrice, language)}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Suggested Related Products */}
        {relatedList.length > 0 && (
          <div className="modal-related-section">
            <h4 className="related-title">{t('product.relatedProducts')}</h4>
            <div className="related-grid">
              {relatedList.map((rel) => {
                const relImg = rel.images?.[0] || '';
                const relName = language === 'ar' ? rel.nameAr : rel.nameEn;
                const relPrice = rel.sizes?.[0]?.price || rel.price;
                return (
                  <button
                    key={rel.id}
                    type="button"
                    className="related-item-card"
                    onClick={() => onSelectProduct(rel)}
                  >
                    <img src={relImg} alt={relName} className="related-img" />
                    <div className="related-info">
                      <span className="related-name">{relName}</span>
                      <span className="related-price">{formatPrice(relPrice, language)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
