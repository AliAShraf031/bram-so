import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { products } from '../../data/products';
import ProductCard from '../ProductCard/ProductCard';
import './BestSellers.css';

export default function BestSellers({ onViewDetails }) {
  const { t } = useLanguage();

  const bestSellerProducts = products.filter((p) => p.bestSeller);

  if (bestSellerProducts.length === 0) return null;

  return (
    <section id="best-sellers" className="best-sellers-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">⭐ {t('sections.bestSellersTitle')}</span>
          <h2>{t('sections.bestSellersTitle')}</h2>
          <p>{t('sections.bestSellersSubtitle')}</p>
        </div>

        <div className="best-sellers-grid">
          {bestSellerProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
