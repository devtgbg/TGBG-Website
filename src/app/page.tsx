import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import ProductCard from '@/components/ProductCard';
import TestimonialCard from '@/components/TestimonialCard';
import { products } from '@/data/products';

export default function HomePage() {
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      {/* ═══════════════════ HERO SECTION ═══════════════════ */}
      <section
        className="gradient-hero-bg"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          paddingTop: 120,
          paddingBottom: 60,
        }}
      >
        {/* Background decorative letters */}
        <div
          style={{
            position: 'absolute',
            top: -40,
            left: -20,
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(200px, 30vw, 400px)',
            fontWeight: 900,
            color: 'rgba(255,255,255,0.02)',
            lineHeight: 0.9,
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          TGBG
        </div>

        <div
          className="container-custom grid-responsive-2col"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 40,
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {/* Left: Text */}
          <div className="animate-fade-in-up">
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                color: 'white',
                textTransform: 'uppercase',
                marginBottom: 20,
                lineHeight: 1.05,
              }}
            >
              Your Trusted
              <br />
              <span style={{ color: '#a3d9b1' }}>Buggy Partner</span>
            </h1>
            <p
              style={{
                fontSize: 16,
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.7,
                marginBottom: 8,
                maxWidth: 480,
              }}
            >
              Dubai&apos;s trusted destination for premium golf buggies — from
              custom sales and flexible rentals to full-service maintenance.
              Built for resorts, communities, and corporate fleets.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 14,
                color: '#38bdf8',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 32,
              }}
            >
              The Golf Buggy Guy — Drive With Confidence
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link
                href="/fleet"
                className="btn-primary"
                style={{
                  background: 'white',
                  color: 'var(--primary-dark)',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                </svg>
                Browse Fleet
              </Link>
              <Link
                href="/services"
                className="btn-outline"
                style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}
              >
                Our Services
              </Link>
            </div>
          </div>

          {/* Right: Buggy Illustration */}
          <div className="animate-float" style={{ textAlign: 'center' }}>
            <svg
              width="100%"
              viewBox="0 0 500 350"
              fill="none"
              style={{ maxWidth: 500 }}
            >
              {/* Cart body */}
              <rect
                x="80"
                y="100"
                width="340"
                height="120"
                rx="16"
                fill="rgba(255,255,255,0.15)"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="2"
              />
              {/* Roof */}
              <rect
                x="100"
                y="40"
                width="220"
                height="70"
                rx="8"
                fill="rgba(255,255,255,0.1)"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="2"
              />
              {/* Roof pillars */}
              <line
                x1="120"
                y1="110"
                x2="110"
                y2="70"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="3"
              />
              <line
                x1="310"
                y1="110"
                x2="300"
                y2="70"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="3"
              />
              {/* Windshield */}
              <rect
                x="115"
                y="75"
                width="180"
                height="30"
                rx="4"
                fill="rgba(125,211,252,0.2)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="1"
              />
              {/* Seats */}
              <rect
                x="130"
                y="125"
                width="60"
                height="40"
                rx="6"
                fill="rgba(255,255,255,0.12)"
              />
              <rect
                x="210"
                y="125"
                width="60"
                height="40"
                rx="6"
                fill="rgba(255,255,255,0.12)"
              />
              <rect
                x="290"
                y="125"
                width="60"
                height="40"
                rx="6"
                fill="rgba(255,255,255,0.12)"
              />
              {/* Headlights */}
              <circle cx="100" cy="160" r="8" fill="#38bdf8" opacity="0.8" />
              <circle cx="400" cy="160" r="8" fill="#f87171" opacity="0.6" />
              {/* Front wheel */}
              <circle
                cx="140"
                cy="250"
                r="35"
                fill="rgba(255,255,255,0.08)"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="3"
              />
              <circle
                cx="140"
                cy="250"
                r="20"
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="2"
              />
              <circle cx="140" cy="250" r="6" fill="rgba(255,255,255,0.3)" />
              {/* Rear wheel */}
              <circle
                cx="360"
                cy="250"
                r="35"
                fill="rgba(255,255,255,0.08)"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="3"
              />
              <circle
                cx="360"
                cy="250"
                r="20"
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="2"
              />
              <circle cx="360" cy="250" r="6" fill="rgba(255,255,255,0.3)" />
              {/* Axle */}
              <line
                x1="140"
                y1="220"
                x2="140"
                y2="230"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="4"
              />
              <line
                x1="360"
                y1="220"
                x2="360"
                y2="230"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="4"
              />
              {/* Ground shadow */}
              <ellipse
                cx="250"
                cy="290"
                rx="180"
                ry="10"
                fill="rgba(0,0,0,0.15)"
              />
              {/* Steering wheel */}
              <circle
                cx="155"
                cy="135"
                r="12"
                fill="none"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* ═══════════════════ TRUSTED BRANDS ═══════════════════ */}
      <section
        style={{ padding: '40px 0', borderBottom: '1px solid var(--border)' }}
      >
        <div className="container-custom">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 24,
              flexWrap: 'wrap',
              marginBottom: 16,
            }}
          >
            <div className="stripes">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 16,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Trusted Brands, Trusted Quality
            </p>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 48,
              flexWrap: 'wrap',
              padding: '16px 0',
            }}
          >
            {['EZGO', 'Club Car', 'Yamaha', 'Garia', 'Tomberlin'].map(
              (brand) => (
                <div
                  key={brand}
                  style={{
                    padding: '12px 24px',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    fontFamily: 'var(--font-heading)',
                    fontSize: 16,
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  {brand}
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* ═══════════════════ OUR PROCESS ═══════════════════ */}
      <section className="section">
        <div className="container-custom">
          <SectionHeader label="How It Works" title="Our Service Process" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 24,
            }}
          >
            {[
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1c6635"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                ),
                title: 'Source',
                description:
                  'We source only the finest buggies from reputable manufacturers, ensuring top-quality vehicles that meet our rigorous standards.',
                borderColor: '#1c6635',
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#309346"
                    strokeWidth="2"
                  >
                    <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                  </svg>
                ),
                title: 'Customize',
                description:
                  'We add parts and accessories to customize each buggy to your exact specifications, offering a wide range of options for personal and corporate needs.',
                borderColor: '#309346',
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                  >
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                  </svg>
                ),
                title: 'Inspect',
                description:
                  'Each buggy undergoes a rigorous inspection process. Our team of experts thoroughly tests every vehicle before it reaches you.',
                borderColor: '#10b981',
              },
              {
                icon: (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2"
                  >
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                ),
                title: 'Deliver',
                description:
                  'We deliver your buggy right to your doorstep fully inspected, charged, and ready to ride. Nationwide delivery available.',
                borderColor: '#f59e0b',
              },
            ].map((step, i) => (
              <div
                key={step.title}
                className="card"
                style={{
                  padding: 28,
                  borderTop: `3px solid ${step.borderColor}`,
                  textAlign: 'center',
                  animationDelay: `${i * 0.15}s`,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 'var(--radius-md)',
                    background: `${step.borderColor}12`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  {step.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 18,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: 10,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                  }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ RIDE WITH CONFIDENCE ═══════════════════ */}
      <section className="section section-alt">
        <div
          className="container-custom grid-responsive-2col"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'center',
          }}
        >
          {/* Image Side */}
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #e8f0eb 0%, #d4edda 100%)',
              height: 400,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="300" height="200" viewBox="0 0 300 200" fill="none">
              <rect
                x="40"
                y="60"
                width="220"
                height="80"
                rx="12"
                fill="#1c6635"
                opacity="0.15"
              />
              <rect
                x="60"
                y="30"
                width="140"
                height="40"
                rx="6"
                fill="#1c6635"
                opacity="0.1"
              />
              <circle
                cx="90"
                cy="160"
                r="24"
                fill="#1c6635"
                stroke="#1c6635"
                strokeWidth="2"
                opacity="0.3"
              />
              <circle cx="90" cy="160" r="12" fill="#1c6635" opacity="0.1" />
              <circle
                cx="210"
                cy="160"
                r="24"
                fill="#1c6635"
                stroke="#1c6635"
                strokeWidth="2"
                opacity="0.3"
              />
              <circle cx="210" cy="160" r="12" fill="#1c6635" opacity="0.1" />
              <text
                x="150"
                y="110"
                textAnchor="middle"
                fill="#1c6635"
                fontSize="14"
                fontFamily="var(--font-heading)"
                opacity="0.5"
              >
                🏌️ Premium Quality
              </text>
            </svg>
          </div>

          {/* Text Side */}
          <div>
            <SectionHeader
              label="Why Choose Us"
              title="Ride With Confidence"
              align="left"
            />
            <p
              style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                marginBottom: 24,
              }}
            >
              At The Golf Buggy Guy, we understand that a buggy is more than
              just a vehicle — it&apos;s your partner on the course, your
              transport at events, and your statement of style. Every buggy we
              offer is meticulously sourced, customized, and inspected to ensure
              the highest standards of quality.
            </p>
            <p
              style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                marginBottom: 32,
              }}
            >
              Whether you&apos;re looking for a personal ride, a corporate
              fleet, or a rental for your next event, we&apos;ve got the perfect
              buggy for you. Our expert team ensures every vehicle meets our
              rigorous quality standards.
            </p>
            <Link href="/about" className="btn-primary">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
              </svg>
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FEATURED FLEET ═══════════════════ */}
      <section className="section">
        <div className="container-custom">
          <SectionHeader
            label="Ready to Ride"
            title="Featured Fleet"
            description="Browse our selection of fully customized buggies available now."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link
              href="/fleet"
              className="btn-secondary"
              style={{ padding: '14px 40px' }}
            >
              View All Available Buggies
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════ WHY CHOOSE US CARDS ═══════════════════ */}
      <section className="section section-alt">
        <div className="container-custom">
          <SectionHeader
            label="Competitive Value"
            title="Discover How We Deliver More"
            description="At The Golf Buggy Guy, we understand that value matters. That's why we strive to offer the best possible experience without compromising on quality."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 24,
            }}
          >
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
              }}
            >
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
                    fontSize: 24,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  Flexible Payment Options
                </h3>
                <p style={{ fontSize: 14, opacity: 0.9, lineHeight: 1.7 }}>
                  Choose from multiple payment plans, including monthly
                  installments, lease-to-own, and outright purchase options. We
                  make owning a buggy accessible for everyone.
                </p>
              </div>
            </div>
            <div
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
              }}
            >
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
                    fontSize: 24,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  Nationwide Delivery
                </h3>
                <p style={{ fontSize: 14, opacity: 0.9, lineHeight: 1.7 }}>
                  We deliver to your doorstep anywhere in the country. Our
                  flat-rate delivery ensures no hidden costs, and each buggy
                  arrives fully charged and ready to ride.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <section className="section">
        <div className="container-custom">
          <SectionHeader label="Testimonials" title="Customer Reviews" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            <TestimonialCard
              quote="Outstanding service from start to finish. The team at The Golf Buggy Guy helped us select the perfect fleet for our resort. Professional, reliable, and the buggies are top-notch quality."
              name="Ahmed Al Maktoum"
              role="Resort Manager"
              rating={5}
            />
            <TestimonialCard
              quote="We rented a fleet for our corporate golf event and the experience was seamless. Delivery on time, pristine condition, and their support team was available throughout. Highly recommended!"
              name="Sarah Johnson"
              role="Event Coordinator"
              rating={5}
            />
            <TestimonialCard
              quote="Best buggy purchase experience I've had. The customization options were impressive and the after-sales AMC contract gives great peace of mind. The whole process was transparent."
              name="Mark Thompson"
              role="Golf Enthusiast"
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* ═══════════════════ CTA BANNER ═══════════════════ */}
      <section
        style={{
          background: 'linear-gradient(135deg, #2a3a2f 0%, #1c6635 100%)',
          padding: '80px 20px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              "url(\"data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.02' fill-rule='evenodd'%3E%3Cpath d='M22 52a4 4 0 108 0 4 4 0 00-8 0zm28 0a4 4 0 108 0 4 4 0 00-8 0zM30 52h20M24 46h32c2 0 3-1 3-3v-8l-6-8H32l-2 4h-8v9c0 3 1 6 2 6z'/%3E%3Cpath d='M38 31v-6h12v2H40v4h-2z' opacity='.6'/%3E%3C/g%3E%3C/svg%3E\")",
            pointerEvents: 'none',
          }}
        />
        <div
          className="container-custom"
          style={{ position: 'relative', zIndex: 1 }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 700,
              color: 'white',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Why Settle For Less?
          </h2>
          <p
            style={{
              fontSize: 16,
              color: 'rgba(255,255,255,0.9)',
              maxWidth: 600,
              margin: '0 auto 32px',
              lineHeight: 1.7,
            }}
          >
            Upgrade to a fully customized buggy from The Golf Buggy Guy. Start
            experiencing quality that lasts, performance you can trust, and
            style that turns heads.
          </p>
          <Link
            href="/fleet"
            className="btn-primary"
            style={{
              background: 'white',
              color: '#1c6635',
              fontSize: 16,
              padding: '16px 36px',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>
            Shop Now
          </Link>
        </div>
      </section>
    </>
  );
}
