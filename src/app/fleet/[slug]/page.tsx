import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container-custom">
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 36 }}>
            Product Not Found
          </h1>
          <p style={{ marginTop: 16, color: 'var(--text-secondary)' }}>
            The buggy you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/fleet"
            className="btn-secondary"
            style={{ marginTop: 24, display: 'inline-flex' }}
          >
            Back to Fleet
          </Link>
        </div>
      </section>
    );
  }

  const similarProducts = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  const accessories = [
    'Premium Seat Covers',
    'Turf Tires',
    'Alloy Wheels',
    'Bluetooth Speaker',
    'LED Light Kit',
    'Windshield',
  ];

  return (
    <>
      {/* Product Detail */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              marginBottom: 32,
              fontSize: 13,
            }}
          >
            <Link
              href="/"
              style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
            >
              Home
            </Link>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <Link
              href="/fleet"
              style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
            >
              Fleet
            </Link>
            <span style={{ color: 'var(--text-muted)' }}>/</span>
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>
              {product.name}
            </span>
          </nav>

          <div
            className="grid-responsive-2col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 48,
              alignItems: 'start',
            }}
          >
            {/* Left: Image Gallery */}
            <div>
              {/* Main Image */}
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                  borderRadius: 'var(--radius-lg)',
                  height: 400,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 16,
                  border: '1px solid var(--border)',
                }}
              >
                <svg width="260" height="180" viewBox="0 0 260 180" fill="none">
                  <rect
                    x="40"
                    y="40"
                    width="180"
                    height="80"
                    rx="12"
                    fill="#cbd5e1"
                  />
                  <rect
                    x="55"
                    y="18"
                    width="110"
                    height="32"
                    rx="6"
                    fill="#94a3b8"
                  />
                  <circle cx="80" cy="140" r="20" fill="#64748b" />
                  <circle cx="80" cy="140" r="12" fill="#94a3b8" />
                  <circle cx="180" cy="140" r="20" fill="#64748b" />
                  <circle cx="180" cy="140" r="12" fill="#94a3b8" />
                  <rect
                    x="50"
                    y="55"
                    width="40"
                    height="24"
                    rx="4"
                    fill="#e2e8f0"
                  />
                  <rect
                    x="100"
                    y="65"
                    width="60"
                    height="4"
                    rx="2"
                    fill="#e2e8f0"
                  />
                </svg>
              </div>
              {/* Thumbnails */}
              <div style={{ display: 'flex', gap: 12 }}>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 80,
                      background:
                        i === 1
                          ? 'var(--primary-light)'
                          : 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      border:
                        i === 1
                          ? '2px solid var(--primary)'
                          : '1px solid var(--border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
                      <rect
                        x="5"
                        y="5"
                        width="30"
                        height="14"
                        rx="3"
                        fill={i === 1 ? '#1c6635' : '#cbd5e1'}
                        opacity="0.3"
                      />
                      <circle
                        cx="13"
                        cy="24"
                        r="4"
                        fill={i === 1 ? '#1c6635' : '#94a3b8'}
                        opacity="0.3"
                      />
                      <circle
                        cx="27"
                        cy="24"
                        r="4"
                        fill={i === 1 ? '#1c6635' : '#94a3b8'}
                        opacity="0.3"
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Details */}
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                {product.tags?.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '4px 12px',
                      background:
                        tag === 'Sale'
                          ? 'var(--error-light)'
                          : 'var(--primary-light)',
                      color: tag === 'Sale' ? 'var(--error)' : 'var(--primary)',
                      fontSize: 12,
                      fontWeight: 600,
                      borderRadius: 'var(--radius-full)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 36,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                {product.name}
              </h1>
              <p
                style={{
                  fontSize: 14,
                  color: 'var(--text-muted)',
                  marginBottom: 20,
                  textTransform: 'uppercase',
                }}
              >
                {product.category}
              </p>

              <p
                style={{
                  fontSize: 15,
                  color: 'var(--text-secondary)',
                  lineHeight: 1.8,
                  marginBottom: 24,
                }}
              >
                The {product.name} is a fully customized, inspected, and
                certified buggy ready for immediate delivery. Built with premium
                components and backed by our quality guarantee, this is the
                perfect vehicle for your needs.
              </p>

              {/* Specs Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: 12,
                  marginBottom: 24,
                }}
              >
                {[
                  { label: 'Seats', value: `${product.seats}`, icon: '👥' },
                  { label: 'Battery', value: product.battery, icon: '🔋' },
                  { label: 'Top Speed', value: product.speed, icon: '⚡' },
                  { label: 'Year', value: '2026', icon: '📅' },
                  { label: 'Range', value: '40 miles', icon: '📍' },
                  { label: 'Warranty', value: '1 Year', icon: '🛡️' },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      padding: 14,
                      background: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-sm)',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 20, marginBottom: 4 }}>
                      {spec.icon}
                    </div>
                    <p
                      style={{
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        marginBottom: 2,
                      }}
                    >
                      {spec.label}
                    </p>
                    <p style={{ fontSize: 14, fontWeight: 600 }}>
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div style={{ marginBottom: 24 }}>
                {[
                  'Flexible Payment Options',
                  'Nationwide Delivery',
                  '1 Year Limited Warranty',
                ].map((feature) => (
                  <div
                    key={feature}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '8px 0',
                      fontSize: 14,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--success)"
                      strokeWidth="2.5"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {feature}
                  </div>
                ))}
              </div>

              {/* Price & CTA */}
              <div
                style={{
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: 24,
                  marginBottom: 24,
                }}
              >
                <p
                  style={{
                    fontSize: 13,
                    color: 'var(--text-muted)',
                    marginBottom: 4,
                  }}
                >
                  Starting From
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 36,
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: 16,
                  }}
                >
                  {product.price}
                </p>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Link
                    href="/contact"
                    className="btn-primary"
                    style={{ flex: 1, textAlign: 'center' }}
                  >
                    Reserve This Buggy
                  </Link>
                  <Link
                    href="/contact"
                    className="btn-outline"
                    style={{ flex: 1, textAlign: 'center' }}
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessories */}
      <section className="section section-alt">
        <div className="container-custom">
          <SectionHeader label="Included" title="Accessories Used" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 16,
            }}
          >
            {accessories.map((acc) => (
              <div
                key={acc}
                style={{
                  padding: 20,
                  background: 'white',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  textAlign: 'center',
                  transition: 'all 0.2s',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--bg-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px',
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--text-secondary)"
                    strokeWidth="2"
                  >
                    <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                  </svg>
                </div>
                <p style={{ fontSize: 13, fontWeight: 500 }}>{acc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment & Delivery */}
      <section className="section">
        <div className="container-custom">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 24,
            }}
          >
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #1c6635 0%, #309346 100%)',
                  padding: 32,
                  color: 'white',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 22,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: 12,
                  }}
                >
                  Flexible Payment Options
                </h3>
                <p style={{ fontSize: 14, opacity: 0.9, lineHeight: 1.7 }}>
                  We accept multiple payment methods. Cash, bank transfer,
                  credit cards and installment plans available. Tailored
                  financing to suit your budget.
                </p>
              </div>
            </div>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div
                style={{
                  background:
                    'linear-gradient(135deg, #2a3a2f 0%, #1c6635 100%)',
                  padding: 32,
                  color: 'white',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 22,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: 12,
                  }}
                >
                  Nationwide Delivery
                </h3>
                <p style={{ fontSize: 14, opacity: 0.9, lineHeight: 1.7 }}>
                  Flat-rate shipping to your doorstep. Each buggy arrives fully
                  charged, inspected and ready to ride. Express delivery
                  available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Buggies */}
      <section className="section section-alt">
        <div className="container-custom">
          <SectionHeader label="Explore More" title="Similar Buggies" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            {similarProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
