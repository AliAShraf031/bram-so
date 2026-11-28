import React, { useState, useMemo, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { bookingConfig } from '../../config/booking';
import { paymentConfig } from '../../config/payment';
import { restaurant } from '../../config/restaurant';
import { formatPrice } from '../../utils/formatPrice';
import { generateWhatsAppMessage, openWhatsApp } from '../../utils/whatsapp';
import WhatsAppIcon from '../common/WhatsAppIcon';
import './Checkout.css';

export default function Checkout({ onBackToMenu }) {
  const { language, t, isRTL } = useLanguage();
  const { items, cartTotal, depositAmount, remainingAmount } = useCart();

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [orderType, setOrderType] = useState('delivery'); // 'delivery' | 'pickup'
  const [governorate, setGovernorate] = useState('gharbia');
  const [bookingDate, setBookingDate] = useState('');
  const [receivingTime, setReceivingTime] = useState('');
  const [area, setArea] = useState('');
  const [address, setAddress] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [notes, setNotes] = useState('');

  // UI status
  const [errors, setErrors] = useState({});
  const [copiedField, setCopiedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Date calculation: minimum date is tomorrow (no same day)
  const { minDateStr, maxDateStr } = useMemo(() => {
    const today = new Date();
    // Tomorrow
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + (bookingConfig.minAdvanceDays || 1));

    // Max 30 days ahead
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + (bookingConfig.maxAdvanceDays || 30));

    const toISOString = (d) => d.toISOString().split('T')[0];

    return {
      minDateStr: toISOString(tomorrow),
      maxDateStr: toISOString(maxDate),
    };
  }, []);

  // Ensure scroll is at the top when entering checkout
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  // Friendly formatted date string for confirmation badge
  const formattedSelectedDate = useMemo(() => {
    if (!bookingDate) return '';
    try {
      const [year, month, day] = bookingDate.split('-').map(Number);
      const dateObj = new Date(year, month - 1, day);
      return dateObj.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    } catch {
      return bookingDate;
    }
  }, [bookingDate, language]);

  // Copy helper
  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!customerName.trim()) {
      newErrors.customerName = t('checkout.errors.nameRequired');
    }

    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.phone = t('checkout.errors.phoneRequired');
    }

    if (!bookingDate) {
      newErrors.bookingDate = t('checkout.errors.dateRequired');
    } else {
      // Validate that date is not today or in past
      const selected = new Date(bookingDate);
      selected.setHours(0, 0, 0, 0);
      const minDate = new Date(minDateStr);
      minDate.setHours(0, 0, 0, 0);

      if (selected < minDate) {
        newErrors.bookingDate = t('checkout.errors.dateInvalid');
      }
    }

    if (!receivingTime) {
      newErrors.receivingTime = t('checkout.errors.timeRequired');
    }

    if (orderType === 'delivery') {
      if (!area.trim()) {
        newErrors.area = t('checkout.errors.areaRequired');
      }
      if (!address.trim()) {
        newErrors.address = t('checkout.errors.addressRequired');
      }
    }

    if (items.length === 0) {
      newErrors.cart = t('checkout.errors.cartEmpty');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit and open WhatsApp
  const handleSubmitOrder = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      // Scroll to the first error
      const errorEl = document.querySelector('.form-input-error');
      if (errorEl) {
        errorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    const selectedGov = restaurant.deliveryGovernorates.find((g) => g.id === governorate);
    const govName = selectedGov ? selectedGov[language] : '';

    const orderData = {
      items,
      customerName: customerName.trim(),
      phone: phone.trim(),
      orderType,
      governorate: govName,
      area: area.trim(),
      address: address.trim(),
      deliveryInstructions: deliveryInstructions.trim(),
      bookingDate,
      receivingTime,
      notes: notes.trim(),
      subtotal: cartTotal,
      deposit: depositAmount,
      remaining: remainingAmount,
    };

    const message = generateWhatsAppMessage(orderData);
    openWhatsApp(message);

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1500);
  };

  const isCartEmpty = items.length === 0;

  return (
    <section id="checkout" className="checkout-section section-padding">
      <div className="container">
        {/* Top Back Navigation Bar */}
        <div className="checkout-top-bar">
          <button
            type="button"
            className="btn-back-to-menu"
            onClick={onBackToMenu}
            aria-label="Back to menu"
          >
            <span className="back-arrow">{isRTL ? '→' : '←'}</span>
            <span>{t('checkout.backToMenu')}</span>
          </button>
          <span className="checkout-security-tag">
            <span className="tag-lock">🔒</span>
            <span>حجز مؤكد ودفع آمن</span>
          </span>
        </div>

        <div className="section-header">
          <span className="section-badge">📅 {t('sections.checkoutTitle')}</span>
          <h2>{t('sections.checkoutTitle')}</h2>
          <p>{t('sections.checkoutSubtitle')}</p>
        </div>

        {/* Notice of advance booking policy */}
        <div className="advance-booking-alert" role="alert">
          <div className="alert-icon">⚠️</div>
          <div className="alert-content">
            <h4 className="alert-title">{t('checkout.noticeTitle')}</h4>
            <p className="alert-text">{t('checkout.noticeAdvance')}</p>
          </div>
        </div>

        {isCartEmpty ? (
          <div className="checkout-empty-banner">
            <span className="empty-cart-icon">🛒</span>
            <h3>{t('checkout.errors.cartEmpty')}</h3>
            <p>يرجى اختيار البوكسات المفضلة أولاً لحساب العربون وإتمام الحجز.</p>
            <a
              href="#menu"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onBackToMenu?.();
              }}
            >
              {t('cart.exploreMenu')}
            </a>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmitOrder} noValidate>
            <div className="checkout-columns-layout">
              {/* Left Column: Form Inputs */}
              <div className="checkout-inputs-col">
                {/* 1. Customer Info */}
                <div className="form-card-block">
                  <h3 className="block-title">
                    <span className="block-step">1</span>
                    <span>{t('checkout.customerInfo')}</span>
                  </h3>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="customerName" className="form-label">
                        {t('checkout.fullName')} <span className="req">*</span>
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        className={`form-input ${errors.customerName ? 'has-error' : ''}`}
                        placeholder={t('checkout.fullNamePlaceholder')}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                      />
                      {errors.customerName && (
                        <span className="form-input-error">{errors.customerName}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="customerPhone" className="form-label">
                        {t('checkout.phone')} <span className="req">*</span>
                      </label>
                      <input
                        id="customerPhone"
                        type="tel"
                        className={`form-input ${errors.phone ? 'has-error' : ''}`}
                        placeholder={t('checkout.phonePlaceholder')}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                      {errors.phone && (
                        <span className="form-input-error">{errors.phone}</span>
                      )}
                    </div>
                  </div>

                  {/* Order Type Selector */}
                  <div className="form-group mt-3">
                    <label className="form-label">{t('checkout.orderType')}</label>
                    <div className="order-type-tabs">
                      <button
                        type="button"
                        className={`order-type-tab ${orderType === 'delivery' ? 'is-active' : ''}`}
                        onClick={() => setOrderType('delivery')}
                      >
                        <span className="type-icon">🚗</span>
                        <span className="type-text">{t('checkout.delivery')}</span>
                      </button>
                      <button
                        type="button"
                        className={`order-type-tab ${orderType === 'pickup' ? 'is-active' : ''}`}
                        onClick={() => setOrderType('pickup')}
                      >
                        <span className="type-icon">📍</span>
                        <span className="type-text">{t('checkout.pickup')}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. Booking Date & Time */}
                <div className="form-card-block">
                  <h3 className="block-title">
                    <span className="block-step">2</span>
                    <span>{t('checkout.bookingDetails')}</span>
                  </h3>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="bookingDate" className="form-label">
                        {t('checkout.date')} <span className="req">*</span>
                      </label>
                      <div className="date-input-container">
                        <input
                          id="bookingDate"
                          type="date"
                          className={`form-input date-input-field ${errors.bookingDate ? 'has-error' : ''}`}
                          min={minDateStr}
                          max={maxDateStr}
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          onClick={(e) => {
                            try {
                              e.currentTarget.showPicker?.();
                            } catch {}
                          }}
                          required
                        />
                        <button
                          type="button"
                          className="date-input-icon-btn"
                          aria-label="Open date picker"
                          tabIndex={-1}
                          onClick={() => {
                            const dateEl = document.getElementById('bookingDate');
                            try {
                              if (typeof dateEl?.showPicker === 'function') {
                                dateEl.showPicker();
                              } else {
                                dateEl?.focus();
                              }
                            } catch {
                              dateEl?.focus();
                            }
                          }}
                        >
                          📅
                        </button>
                      </div>

                      {formattedSelectedDate && (
                        <div className="selected-date-badge">
                          <span className="badge-check">✓</span>
                          <span>
                            {language === 'ar' ? 'تاريخ الحجز المختار:' : 'Selected date:'}{' '}
                            <strong>{formattedSelectedDate}</strong>
                          </span>
                        </div>
                      )}

                      <span className="input-helper-text">
                        📅 {t('checkout.dateHelper')}
                      </span>
                      {errors.bookingDate && (
                        <span className="form-input-error">{errors.bookingDate}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="receivingTime" className="form-label">
                        {t('checkout.timeSlot')} <span className="req">*</span>
                      </label>
                      <select
                        id="receivingTime"
                        className={`form-input form-select ${errors.receivingTime ? 'has-error' : ''}`}
                        value={receivingTime}
                        onChange={(e) => setReceivingTime(e.target.value)}
                        required
                      >
                        <option value="">{t('checkout.selectTimePlaceholder')}</option>
                        {bookingConfig.availableTimeSlots.map((slot, index) => (
                          <option key={index} value={slot.value}>
                            {language === 'ar' ? slot.ar : slot.en}
                          </option>
                        ))}
                      </select>
                      {errors.receivingTime && (
                        <span className="form-input-error">{errors.receivingTime}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Delivery or Pickup Details */}
                <div className="form-card-block">
                  <h3 className="block-title">
                    <span className="block-step">3</span>
                    <span>
                      {orderType === 'delivery'
                        ? t('checkout.deliveryDetails')
                        : t('checkout.pickupDetails')}
                    </span>
                  </h3>

                  {orderType === 'delivery' ? (
                    <>
                      {/* Delivery Coverage Governorates Notice */}
                      <div className="governorates-badge-callout">
                        <span className="gov-notice-text">{t('checkout.governoratesNotice')}</span>
                      </div>

                      {/* Delivery Fee Notice (Strictly NOT in restaurant total) */}
                      <div className="delivery-fee-callout">
                        <span className="callout-icon">📌</span>
                        <span className="callout-text">{t('checkout.deliveryFeeNotice')}</span>
                      </div>

                      <div className="form-group">
                        <label htmlFor="deliveryGovernorate" className="form-label">
                          {t('checkout.governorate')} <span className="req">*</span>
                        </label>
                        <select
                          id="deliveryGovernorate"
                          className="form-input form-select"
                          value={governorate}
                          onChange={(e) => setGovernorate(e.target.value)}
                        >
                          {restaurant.deliveryGovernorates.map((gov) => (
                            <option key={gov.id} value={gov.id}>
                              {gov[language]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label htmlFor="deliveryArea" className="form-label">
                          {t('checkout.area')} <span className="req">*</span>
                        </label>
                        <input
                          id="deliveryArea"
                          type="text"
                          className={`form-input ${errors.area ? 'has-error' : ''}`}
                          placeholder={t('checkout.areaPlaceholder')}
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          required
                        />
                        {errors.area && (
                          <span className="form-input-error">{errors.area}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="deliveryAddress" className="form-label">
                          {t('checkout.address')} <span className="req">*</span>
                        </label>
                        <input
                          id="deliveryAddress"
                          type="text"
                          className={`form-input ${errors.address ? 'has-error' : ''}`}
                          placeholder={t('checkout.addressPlaceholder')}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          required
                        />
                        {errors.address && (
                          <span className="form-input-error">{errors.address}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="deliveryInstructions" className="form-label">
                          {t('checkout.deliveryInstructions')}
                        </label>
                        <input
                          id="deliveryInstructions"
                          type="text"
                          className="form-input"
                          placeholder={t('checkout.deliveryInstructionsPlaceholder')}
                          value={deliveryInstructions}
                          onChange={(e) => setDeliveryInstructions(e.target.value)}
                        />
                      </div>
                    </>
                  ) : (
                    /* Pickup Notice */
                    <div className="pickup-notice-box">
                      <div className="pickup-icon">📍</div>
                      <div className="pickup-info">
                        <h4>{bookingConfig.pickupLocation[language]}</h4>
                        <p>{t('checkout.pickupNotice')}</p>
                      </div>
                    </div>
                  )}

                  {/* Extra Notes */}
                  <div className="form-group mt-3">
                    <label htmlFor="orderNotes" className="form-label">
                      {t('checkout.additionalNotes')}
                    </label>
                    <textarea
                      id="orderNotes"
                      rows="2"
                      className="form-input form-textarea"
                      placeholder={t('checkout.additionalNotesPlaceholder')}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary & InstaPay Details */}
              <div className="checkout-summary-col">
                <div className="summary-card-sticky">
                  {/* Financial Breakdown */}
                  <div className="summary-box">
                    <h3 className="summary-card-title">{t('checkout.summaryTitle')}</h3>

                    {/* Items Mini List */}
                    <div className="summary-items-preview">
                      {items.map((item) => (
                        <div key={item.cartItemId} className="summary-item-line">
                          <span className="item-name-qty">
                            {language === 'ar' ? item.nameAr : item.nameEn} × {item.quantity}
                          </span>
                          <span className="item-price-calc">
                            {formatPrice(item.unitPrice * item.quantity, language)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="summary-divider"></div>

                    {/* Totals */}
                    <div className="summary-financial-rows">
                      <div className="financial-row subtotal-row">
                        <span>{t('checkout.restaurantTotal')}</span>
                        <span className="row-amount">{formatPrice(cartTotal, language)}</span>
                      </div>

                      <div className="financial-row deposit-row highlight-row">
                        <div className="row-label-group">
                          <span className="label-bold">{t('checkout.depositRequired')}</span>
                          {/* <span className="badge-purple">InstaPay</span> */}
                        </div>
                        <span className="deposit-amount-big">
                          {formatPrice(depositAmount, language)}
                        </span>
                      </div>

                      <div className="financial-row remaining-row">
                        <span>{t('checkout.remainingOnDelivery')}</span>
                        <span className="remaining-amount">
                          {formatPrice(remainingAmount, language)}
                        </span>
                      </div>
                    </div>

                    <div className="deposit-warning-box">
                      <span className="warn-icon">ℹ️</span>
                      <span className="warn-text">{t('checkout.depositCondition')}</span>
                    </div>
                  </div>

                  {/* Payment Methods Card (InstaPay + E-Wallet) */}
                  <div className="instapay-payment-card">
                    <div className="instapay-header">
                      <div className="instapay-logo-badge">InstaPay / Wallet</div>
                      <h4>{t('checkout.paymentMethodTitle')}</h4>
                    </div>

                    <p className="instapay-desc">{t('checkout.instapayDesc')}</p>

                    <div className="instapay-details-list">
                      {/* 1. InstaPay by Phone Number */}
                      <div className="instapay-row highlight-payment-row">
                        <div className="instapay-label">
                          📱 {language === 'ar' ? 'إنستاباي برقم الهاتف:' : 'InstaPay by Phone Number:'}
                        </div>
                        <div className="instapay-value-box">
                          <span className="instapay-val font-large">{paymentConfig.account.phoneNumber}</span>
                          <button
                            type="button"
                            className="btn-copy"
                            onClick={() => handleCopy(paymentConfig.account.phoneNumber, 'instapay-phone')}
                            title="نسخ"
                          >
                            {copiedField === 'instapay-phone' ? t('checkout.copySuccess') : t('checkout.copyBtn')}
                          </button>
                        </div>
                      </div>

                      {/* 2. InstaPay by Address / IPA */}
                      <div className="instapay-row">
                        <div className="instapay-label">
                          🌐 {t('checkout.instapayAddress')}
                        </div>
                        <div className="instapay-value-box">
                          <span className="instapay-val">
                            {typeof paymentConfig.account.instapayAddress === 'object'
                              ? paymentConfig.account.instapayAddress[language]
                              : paymentConfig.account.instapayAddress}
                          </span>
                          <button
                            type="button"
                            className="btn-copy"
                            onClick={() =>
                              handleCopy(
                                paymentConfig.account.instapayAddress.raw ||
                                  paymentConfig.account.instapayAddress[language] ||
                                  paymentConfig.account.instapayAddress,
                                'ipa'
                              )
                            }
                            title="نسخ"
                          >
                            {copiedField === 'ipa' ? t('checkout.copySuccess') : t('checkout.copyBtn')}
                          </button>
                        </div>
                      </div>

                      {/* 3. Electronic Wallet on the same Phone Number */}
                      <div className="instapay-row wallet-row">
                        <div className="instapay-label">
                          💳 {language === 'ar' ? 'المحفظة الإلكترونية:' : 'E-Wallet:'}
                        </div>
                        <div className="instapay-value-box">
                          <span className="instapay-val font-large">{paymentConfig.account.phoneNumber}</span>
                          <button
                            type="button"
                            className="btn-copy"
                            onClick={() => handleCopy(paymentConfig.account.phoneNumber, 'wallet')}
                            title="نسخ"
                          >
                            {copiedField === 'wallet' ? t('checkout.copySuccess') : t('checkout.copyBtn')}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="screenshot-reminder">
                      {t('checkout.screenshotReminder')}
                    </div>
                  </div>

                  {/* Submit WhatsApp CTA Button */}
                  <button
                    type="submit"
                    className={`btn-primary submit-whatsapp-btn ${isSubmitting ? 'is-loading' : ''}`}
                    disabled={isSubmitting}
                  >
                    <WhatsAppIcon size={24} className="wa-icon" />
                    <span>{t('checkout.submitWhatsApp')}</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
