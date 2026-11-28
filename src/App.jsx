import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import BestSellers from './components/BestSellers/BestSellers';
import Menu from './components/Menu/Menu';
import PartyOrders from './components/PartyOrders/PartyOrders';
import OurStory from './components/OurStory/OurStory';
import Reviews from './components/Reviews/Reviews';
import Checkout from './components/Checkout/Checkout';
import FAQ from './components/FAQ/FAQ';
import Footer from './components/Footer/Footer';
import CartDrawer from './components/CartDrawer/CartDrawer';
import ProductModal from './components/ProductModal/ProductModal';
import FloatingWhatsApp from './components/FloatingWhatsApp/FloatingWhatsApp';
import BackToTop from './components/BackToTop/BackToTop';
import './App.css';

function MainApp() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const handleOpenProductModal = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseProductModal = () => {
    setSelectedProduct(null);
  };

  // Called from Cart Drawer "متابعة إتمام الحجز"
  const handleProceedToCheckout = () => {
    setIsCheckoutOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Called from Checkout "العودة للمنيو ومتابعة التسوق"
  const handleBackToMenu = () => {
    setIsCheckoutOpen(false);
    setTimeout(() => {
      const menuEl = document.getElementById('menu');
      if (menuEl) {
        menuEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <div className="bramso-app">
      {/* 1. Top Announcement Marquee Bar */}
      <AnnouncementBar />

      {/* 2. Sticky Header & Navigation */}
      <Header onNavClick={() => setIsCheckoutOpen(false)} />

      <main id="main-content">
        {isCheckoutOpen ? (
          /* Checkout appears ONLY when the user clicks Proceed to Checkout! */
          <Checkout onBackToMenu={handleBackToMenu} />
        ) : (
          /* Standard Home page flow */
          <>
            {/* 3. Hero Section with Real Product Slider */}
            <Hero
              onOrderClick={() => {
                const menuEl = document.getElementById('menu');
                if (menuEl) menuEl.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* 4. Best Sellers Highlights */}
            <BestSellers onViewDetails={handleOpenProductModal} />

            {/* 5. Full Menu with Category Filter Tabs */}
            <Menu onViewDetails={handleOpenProductModal} />

            {/* 6. Special Party & Event Orders Section */}
            <PartyOrders />

            {/* 7. Special Our Story Tribute Section */}
            <OurStory />

            {/* 7. Customer Reviews Carousel with Lightbox */}
            <Reviews />

            {/* 8. FAQ Accordion */}
            <FAQ />
          </>
        )}
      </main>

      {/* 9. Footer */}
      <Footer onNavClick={() => setIsCheckoutOpen(false)} />

      {/* 10. Shopping Cart Drawer */}
      <CartDrawer onProceedToCheckout={handleProceedToCheckout} />

      {/* 11. Product Details Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={handleCloseProductModal}
          onSelectProduct={setSelectedProduct}
        />
      )}

      {/* 12. Floating WhatsApp CTA */}
      <FloatingWhatsApp />

      {/* 13. Back To Top */}
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <MainApp />
      </CartProvider>
    </LanguageProvider>
  );
}
