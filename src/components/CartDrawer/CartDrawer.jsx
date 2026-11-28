import React, { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import './CartDrawer.css';

export default function CartDrawer({ onProceedToCheckout }) {
  const { language, t, isRTL } = useLanguage();
  const {
    items,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    cartTotal,
    depositAmount,
    itemCount,
  } = useCart();

  // Handle ESC key and scroll lock
  useEffect(() => {
    if (!isCartOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeCart();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  const handleCheckoutClick = () => {
    closeCart();
    if (onProceedToCheckout) {
      onProceedToCheckout();
    } else {
      const checkoutEl = document.getElementById('checkout');
      if (checkoutEl) {
        checkoutEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleBrowseMenu = () => {
    closeCart();
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Background Overlay */}
      <div
        className={`cart-drawer-overlay ${isCartOpen ? 'is-open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-out Drawer */}
      <div
        className={`cart-drawer-container ${isCartOpen ? 'is-open' : ''} ${isRTL ? 'dir-rtl' : 'dir-ltr'}`}
        data-drawer="cart"
        role="dialog"
        aria-modal="true"
        aria-label={t('cart.title')}
      >
        {/* Header */}
        <div className="cart-drawer-header">
          <div className="cart-header-title-box">
            <h2 className="cart-header-title">{t('cart.title')}</h2>
            <span className="cart-header-count">
              ({itemCount} {itemCount === 1 ? t('cart.itemCount') : t('cart.itemsCount')})
            </span>
          </div>

          <div className="cart-header-actions">
            {items.length > 0 && (
              <button
                type="button"
                className="cart-clear-btn"
                onClick={clearCart}
                title={t('cart.clearCart')}
              >
                {t('cart.clearCart')}
              </button>
            )}
            <button
              type="button"
              className="cart-close-btn"
              data-action="close-cart"
              onClick={closeCart}
              aria-label="Close cart"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content Body */}
        {items.length === 0 ? (
          /* Empty Cart State */
          <div className="cart-empty-state">
            <div className="empty-icon-circle">
              <span className="empty-icon">🛒</span>
            </div>
            <h3 className="empty-title">{t('cart.emptyTitle')}</h3>
            <p className="empty-subtitle">{t('cart.emptySubtitle')}</p>
            <button type="button" className="btn-primary empty-browse-btn" onClick={handleBrowseMenu}>
              <span>{t('cart.exploreMenu')}</span>
              <span className="arrow-icon">{isRTL ? '←' : '→'}</span>
            </button>
          </div>
        ) : (
          /* Items List */
          <div className="cart-items-list">
            {items.map((item) => {
              const itemName = language === 'ar' ? item.nameAr : item.nameEn;
              const sizeName = item.selectedSize
                ? language === 'ar'
                  ? item.selectedSize.nameAr
                  : item.selectedSize.nameEn
                : null;
              const baseSauceName = item.selectedBaseSauce
                ? language === 'ar'
                  ? item.selectedBaseSauce.nameAr
                  : item.selectedBaseSauce.nameEn
                : null;
              const saucesNames =
                item.selectedSauces && item.selectedSauces.length > 0
                  ? item.selectedSauces
                      .map((s) => (language === 'ar' ? s.nameAr : s.nameEn))
                      .join('، ')
                  : null;
              const addonsNames =
                item.selectedAddons && item.selectedAddons.length > 0
                  ? item.selectedAddons
                      .map((a) => (language === 'ar' ? a.nameAr : a.nameEn))
                      .join('، ')
                  : null;

              const itemTotal = item.unitPrice * item.quantity;

              return (
                <div key={item.cartItemId} className="cart-item-row">
                  <img src={item.image} alt={itemName} className="cart-item-img" />

                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <h4 className="cart-item-name">{itemName}</h4>
                      <button
                        type="button"
                        className="cart-item-remove-btn"
                        onClick={() => removeItem(item.cartItemId)}
                        aria-label={`Remove ${itemName}`}
                        title="حذف المنتج"
                      >
                        🗑️
                      </button>
                    </div>

                    {/* Options Badges */}
                    <div className="cart-item-options">
                      {sizeName && (
                        <span className="option-pill size-pill">
                          📏 {sizeName}
                        </span>
                      )}
                      {baseSauceName && (
                        <span className="option-pill base-sauce-pill">
                          🥣 {t('cart.baseSauce')} {baseSauceName}
                        </span>
                      )}
                      {saucesNames && (
                        <span className="option-pill sauce-pill">
                          🍯 {saucesNames}
                        </span>
                      )}
                      {addonsNames && (
                        <span className="option-pill addon-pill">
                          ✨ {addonsNames}
                        </span>
                      )}
                    </div>

                    {/* Quantity & Item Subtotal */}
                    <div className="cart-item-bottom">
                      <div className="cart-qty-stepper">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="cart-qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-price-box">
                        <span className="cart-item-total">{formatPrice(itemTotal, language)}</span>
                        {item.quantity > 1 && (
                          <span className="cart-item-unit-note">
                            ({formatPrice(item.unitPrice, language)} / بوكس)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer with Summary & Checkout CTA */}
        {items.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-line">
              <span className="summary-label">{t('cart.subtotal')}</span>
              <span className="summary-val">{formatPrice(cartTotal, language)}</span>
            </div>

            <div className="cart-summary-line deposit-highlight">
              <span className="summary-label">
                <span>{t('cart.depositNotice')}</span>
                <span className="deposit-tag">InstaPay</span>
              </span>
              <span className="summary-val deposit-val">
                {formatPrice(depositAmount, language)}
              </span>
            </div>

            <button
              type="button"
              className="btn-primary cart-checkout-btn"
              onClick={handleCheckoutClick}
            >
              <span>{t('cart.checkoutBtn')}</span>
              <span className="arrow-icon">{isRTL ? '←' : '→'}</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
