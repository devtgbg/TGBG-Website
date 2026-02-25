'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';
import ProductCard from '@/components/ProductCard';
import { products, rentalProducts } from '@/data/products';

type FilterType = 'all' | 'sale' | 'rental';

export default function FleetPage() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredProducts =
    filter === 'all'
      ? [...products, ...rentalProducts]
      : filter === 'sale'
        ? products
        : rentalProducts;

  return (
    <>
      {/* Hero */}
      <section
        className="gradient-hero-bg"
        style={{
          padding: '100px 20px 80px',
          textAlign: 'center',
        }}
      >
        <div className="container-custom">
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 13,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#a3d9b1',
              marginBottom: 12,
            }}
          >
            Our Fleet
          </p>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 700,
              color: 'white',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Available Buggies
          </h1>
          <p
            style={{
              fontSize: 16,
              color: 'rgba(255,255,255,0.8)',
              maxWidth: 600,
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Browse our selection of fully customized buggies available for sale
            and rental.
          </p>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="section">
        <div className="container-custom">
          <SectionHeader label="Browse" title="Our Collection" />

          {/* Filter Tabs */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 8,
              marginBottom: 40,
            }}
          >
            {[
              { key: 'all' as FilterType, label: 'All Buggies' },
              { key: 'sale' as FilterType, label: 'For Sale' },
              { key: 'rental' as FilterType, label: 'For Rent' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                style={{
                  padding: '10px 24px',
                  border: 'none',
                  borderRadius: 'var(--radius-full)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background:
                    filter === tab.key
                      ? 'var(--primary)'
                      : 'var(--bg-secondary)',
                  color: filter === tab.key ? 'white' : 'var(--text-secondary)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Build Your Cart CTA */}
      <section
        style={{
          background: 'linear-gradient(135deg, #2a3a2f 0%, #1c6635 100%)',
          padding: '80px 20px',
          textAlign: 'center',
        }}
      >
        <div className="container-custom">
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 13,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'rgba(255,255,255,0.7)',
              marginBottom: 8,
            }}
          >
            Not Your Style?
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(28px, 4vw, 45px)',
              fontWeight: 700,
              color: 'white',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            Build Your Dream Buggy Today!
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 20,
              color: 'rgba(255,255,255,0.9)',
              textTransform: 'uppercase',
              marginBottom: 32,
            }}
          >
            1 Week Lead Times
          </p>
          <a
            href="/contact"
            className="btn-primary"
            style={{
              background: 'white',
              color: '#FF6B00',
              fontSize: 15,
              padding: '16px 36px',
            }}
          >
            Build Your Dream Buggy
          </a>
        </div>
      </section>
    </>
  );
}
