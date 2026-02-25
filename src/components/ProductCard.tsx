'use client';

import { useState } from 'react';
import Link from 'next/link';

export interface Product {
  slug: string;
  name: string;
  category: string;
  price: string;
  priceLabel?: string;
  seats: number;
  battery: string;
  speed: string;
  color?: string;
  colorHex?: string;
  year?: number;
  streetLegal?: boolean;
  accessories?: string[];
  image?: string;
  tags?: string[];
}

interface ProductCardProps {
  product: Product;
}

/* ── Distinct accessory icons per type ── */
function AccessoryIcon({ label }: { label: string }) {
  const l = label.toLowerCase();

  if (l.includes('seat'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 18v-3a2 2 0 012-2h8a2 2 0 012 2v3" />
        <path d="M6 8V6a2 2 0 012-2h8a2 2 0 012 2v2" />
        <rect x="4" y="8" width="16" height="5" rx="2" />
      </svg>
    );
  if (l.includes('tyre') || l.includes('tire') || l.includes('wheel'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    );
  if (l.includes('speaker') || l.includes('audio') || l.includes('bluetooth'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="2" width="16" height="20" rx="3" />
        <circle cx="12" cy="14" r="4" />
        <circle cx="12" cy="14" r="1" />
        <line x1="8" y1="6" x2="16" y2="6" />
      </svg>
    );
  if (l.includes('light') || l.includes('led'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M12 2v1" />
        <path d="M12 7a4 4 0 014 4c0 1.5-1 2.5-1.5 3.5H9.5C9 13.5 8 12.5 8 11a4 4 0 014-4z" />
      </svg>
    );
  if (l.includes('cover') || l.includes('rain') || l.includes('windshield'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2a8 8 0 018 8v4H4v-4a8 8 0 018-8z" />
        <path d="M4 14v4a2 2 0 002 2h12a2 2 0 002-2v-4" />
      </svg>
    );
  if (l.includes('mirror'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="10" rx="6" ry="8" />
        <line x1="12" y1="18" x2="12" y2="22" />
        <line x1="8" y1="22" x2="16" y2="22" />
      </svg>
    );
  if (l.includes('gps') || l.includes('module'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="10" r="3" />
        <path d="M12 2a8 8 0 00-8 8c0 5 8 12 8 12s8-7 8-12a8 8 0 00-8-8z" />
      </svg>
    );
  if (l.includes('cargo') || l.includes('box') || l.includes('rack'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="8" width="18" height="12" rx="2" />
        <path d="M3 14h18" />
        <path d="M12 8v12" />
        <path d="M8 4h8l2 4H6l2-4z" />
      </svg>
    );
  if (l.includes('dash') || l.includes('steering'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="2" />
        <path d="M12 5v5" />
        <path d="M7.5 16l3.5-4" />
        <path d="M16.5 16l-3.5-4" />
      </svg>
    );
  if (l.includes('suspension') || l.includes('lifted'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 18h16" />
        <path d="M6 14l2 4" />
        <path d="M18 14l-2 4" />
        <path d="M8 10v4" />
        <path d="M16 10v4" />
        <path d="M6 10h12" />
        <path d="M12 6v4" />
      </svg>
    );
  if (l.includes('charger') || l.includes('battery'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="18" height="12" rx="2" />
        <line x1="22" y1="11" x2="22" y2="15" />
        <path d="M12 11v4" />
        <path d="M10 13h4" />
      </svg>
    );
  if (l.includes('brand') || l.includes('custom'))
    return (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 7h16" />
        <path d="M4 11h16" />
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 15h8" />
      </svg>
    );

  // Fallback
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#64748b"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M12 8v4" />
      <path d="M10 10h4" />
    </svg>
  );
}

/* ── Accessories Slider ── */
function AccessoriesSlider({ items }: { items: string[] }) {
  const VISIBLE = 3;
  const [startIndex, setStartIndex] = useState(0);
  const canPrev = startIndex > 0;
  const canNext = startIndex + VISIBLE < items.length;

  const visibleItems = items.slice(startIndex, startIndex + VISIBLE);

  return (
    <div style={{ position: 'relative', padding: '14px 20px' }}>
      {/* Left arrow */}
      {canPrev && (
        <button
          onClick={() => setStartIndex((i) => Math.max(0, i - 1))}
          aria-label="Previous accessories"
          style={{
            position: 'absolute',
            left: 4,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 24,
            height: 24,
            borderRadius: '50%',
            border: '1.5px solid #d1d5db',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 2,
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            padding: 0,
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#475569"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
      )}

      {/* Items */}
      <div style={{ display: 'flex', gap: 10 }}>
        {visibleItems.map((acc) => (
          <div key={acc} style={{ textAlign: 'center', flex: 1 }}>
            <div
              style={{
                width: '100%',
                aspectRatio: '1',
                background: '#f1f5f9',
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 6,
              }}
            >
              <AccessoryIcon label={acc} />
            </div>
            <p
              style={{
                fontSize: 10,
                color: 'var(--text-muted)',
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            >
              {acc}
            </p>
          </div>
        ))}
      </div>

      {/* Right arrow */}
      {canNext && (
        <button
          onClick={() =>
            setStartIndex((i) => Math.min(items.length - VISIBLE, i + 1))
          }
          aria-label="Next accessories"
          style={{
            position: 'absolute',
            right: 4,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 24,
            height: 24,
            borderRadius: '50%',
            border: '1.5px solid #d1d5db',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 2,
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            padding: 0,
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#475569"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}
    </div>
  );
}

/* ── ProductCard ── */
export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      style={{
        background: 'white',
        borderRadius: 20,
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.08)';
      }}
    >
      {/* Image */}
      <div
        style={{
          height: 240,
          background: 'linear-gradient(180deg, #f8fafc 0%, #eef2f6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {product.tags && product.tags.length > 0 && (
          <div
            style={{
              position: 'absolute',
              top: 14,
              left: 14,
              display: 'flex',
              gap: 6,
            }}
          >
            {product.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '5px 12px',
                  background:
                    tag === 'Sale' ? 'var(--error)' : 'var(--primary)',
                  color: 'white',
                  fontSize: 11,
                  fontWeight: 700,
                  borderRadius: 999,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <svg width="200" height="140" viewBox="0 0 180 120" fill="none">
          <rect x="30" y="30" width="120" height="50" rx="8" fill="#cbd5e1" />
          <rect x="40" y="15" width="80" height="25" rx="4" fill="#94a3b8" />
          <circle cx="55" cy="90" r="14" fill="#64748b" />
          <circle cx="55" cy="90" r="8" fill="#94a3b8" />
          <circle cx="125" cy="90" r="14" fill="#64748b" />
          <circle cx="125" cy="90" r="8" fill="#94a3b8" />
          <rect x="35" y="35" width="30" height="18" rx="3" fill="#e2e8f0" />
          <rect x="70" y="45" width="40" height="3" rx="1" fill="#e2e8f0" />
        </svg>
      </div>

      {/* Accessories Slider */}
      {product.accessories && product.accessories.length > 0 && (
        <AccessoriesSlider items={product.accessories} />
      )}

      {/* Content */}
      <div
        style={{
          padding: '8px 24px 24px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          textAlign: 'center',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 18,
            fontWeight: 700,
            marginBottom: 4,
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
          }}
        >
          {product.name}
        </h3>
        <p
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: 'var(--primary)',
            marginBottom: 18,
          }}
        >
          {product.priceLabel || 'Starting From'} {product.price}
        </p>

        {/* Specs Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '10px 12px',
            marginBottom: 12,
            textAlign: 'left',
          }}
        >
          <div>
            <p
              style={{
                fontSize: 9,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
                marginBottom: 3,
              }}
            >
              Color:
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  background: product.colorHex || '#1e293b',
                  border: '1.5px solid #d1d5db',
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                }}
              >
                {product.color || '—'}
              </span>
            </div>
          </div>
          <div>
            <p
              style={{
                fontSize: 9,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
                marginBottom: 3,
              }}
            >
              Battery:
            </p>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {product.battery}
            </p>
          </div>
          <div>
            <p
              style={{
                fontSize: 9,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
                marginBottom: 3,
              }}
            >
              Seats:
            </p>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {product.seats} Seats
            </p>
          </div>
          <div>
            <p
              style={{
                fontSize: 9,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
                marginBottom: 3,
              }}
            >
              Street Legal:
            </p>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {product.streetLegal ? 'Yes' : 'No'}
            </p>
          </div>
          <div>
            <p
              style={{
                fontSize: 9,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 600,
                marginBottom: 3,
              }}
            >
              Year:
            </p>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}
            >
              {product.year || '—'}
            </p>
          </div>
        </div>

        {/* Pill Buttons */}
        <div
          style={{
            display: 'flex',
            gap: 10,
            marginTop: 'auto',
            paddingTop: 10,
          }}
        >
          <Link
            href={`/fleet/${product.slug}`}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '12px 16px',
              fontSize: 12,
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              background: 'var(--primary)',
              color: 'white',
              borderRadius: 999,
              textDecoration: 'none',
              transition: 'background 0.2s',
            }}
          >
            Buy Now
          </Link>
          <Link
            href={`/fleet/${product.slug}`}
            style={{
              flex: 1,
              textAlign: 'center',
              padding: '12px 16px',
              fontSize: 12,
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              background: 'transparent',
              color: 'var(--text-primary)',
              border: '2px solid var(--border)',
              borderRadius: 999,
              textDecoration: 'none',
              transition: 'border-color 0.2s',
            }}
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}
