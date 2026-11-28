import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { products } from '../../data/products';
import { categories } from '../../data/categories';
import ProductCard from '../ProductCard/ProductCard';
import './Menu.css';

export default function Menu({ onViewDetails }) {
  const { language, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return products;
    }
    return products.filter((p) => p.category?.id === activeCategory);
  }, [activeCategory]);

  return (
    <section id="menu" className="menu-section section-padding">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">🍰 {t('sections.menuTitle')}</span>
          <h2>{t('sections.menuTitle')}</h2>
          <p>{t('sections.menuSubtitle')}</p>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs-container" role="tablist">
          <button
            type="button"
            className={`category-tab-btn ${activeCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveCategory('all')}
            role="tab"
            aria-selected={activeCategory === 'all'}
          >
            <span className="tab-icon">✨</span>
            <span className="tab-label">{t('categories.all')}</span>
            <span className="tab-count">({products.length})</span>
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.category?.id === cat.id).length;
            const catName = language === 'ar' ? cat.nameAr : cat.nameEn;
            const icon = cat.id === 'sweets' ? '🍪' : cat.id === 'boxes' ? '🎁' : '🍕';
            return (
              <button
                key={cat.id}
                type="button"
                className={`category-tab-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                role="tab"
                aria-selected={activeCategory === cat.id}
              >
                <span className="tab-icon">{icon}</span>
                <span className="tab-label">{catName}</span>
                <span className="tab-count">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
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
