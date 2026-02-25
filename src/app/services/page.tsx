import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';

export const metadata = {
  title: 'Services | The Golf Buggy Guy — Rentals, Sales, AMC & More',
  description:
    'Comprehensive buggy services including rentals, sales, annual maintenance contracts, parts, and corporate solutions.',
};

export default function ServicesPage() {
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
            What We Offer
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
            Our Services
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
            From rentals to sales, maintenance to parts — we provide end-to-end
            buggy solutions for every need.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container-custom">
          <SectionHeader
            label="Complete Solutions"
            title="Everything You Need"
            description="We offer a comprehensive range of services designed to meet both personal and corporate buggy needs."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 24,
            }}
          >
            <ServiceCard
              icon={
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1c6635"
                  strokeWidth="2"
                >
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              }
              title="Buggy Rentals"
              description="Short-term and long-term buggy rentals for events, resorts, golf courses, and personal use. Our rental fleet is always maintained to the highest standards."
              borderColor="#1c6635"
              features={[
                'Daily, weekly & monthly rates',
                'Event fleet packages',
                'Delivered to your location',
                '24/7 roadside support',
              ]}
            />
            <ServiceCard
              icon={
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#309346"
                  strokeWidth="2"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
                </svg>
              }
              title="Buggy Sales"
              description="New and refurbished buggies from top brands. Each vehicle is customized to your specifications and delivered with a comprehensive warranty."
              borderColor="#309346"
              features={[
                'New & refurbished options',
                'Custom configuration',
                'Financing available',
                '1-year limited warranty',
              ]}
            />
            <ServiceCard
              icon={
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                >
                  <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                </svg>
              }
              title="AMC Contracts"
              description="Annual Maintenance Contracts that keep your buggies in peak condition. Scheduled servicing, priority support, and genuine parts included."
              borderColor="#10b981"
              features={[
                'Scheduled maintenance visits',
                'Priority breakdown support',
                'Genuine OEM parts',
                'Battery health monitoring',
              ]}
            />
            <ServiceCard
              icon={
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              }
              title="Parts & Accessories"
              description="Genuine replacement parts and premium accessories for all major buggy brands. From batteries to body kits, we stock everything you need."
              borderColor="#f59e0b"
              features={[
                'OEM & aftermarket parts',
                'Batteries & chargers',
                'Body kits & custom wheels',
                'Fast shipping',
              ]}
            />
            <ServiceCard
              icon={
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2a3a2f"
                  strokeWidth="2"
                >
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" />
                  <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
              }
              title="Corporate Solutions"
              description="Tailored fleet solutions for businesses, resorts, and organizations. Bulk pricing, fleet management, and dedicated account support."
              borderColor="#2a3a2f"
              features={[
                'Fleet leasing & management',
                'Bulk purchase discounts',
                'Branded customization',
                'Dedicated account manager',
              ]}
            />
            <ServiceCard
              icon={
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#99a6a3"
                  strokeWidth="2"
                >
                  <rect x="1" y="6" width="18" height="12" rx="2" />
                  <line x1="23" y1="13" x2="23" y2="11" />
                </svg>
              }
              title="Battery Services"
              description="Full battery diagnostics, replacement, and recycling services. We work with all battery types including lithium-ion and lead-acid."
              borderColor="#99a6a3"
              features={[
                'Battery health diagnostics',
                'Lithium & lead-acid options',
                'Eco-friendly recycling',
                'Extended warranty available',
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: 'linear-gradient(135deg, #2a3a2f 0%, #1c6635 100%)',
          padding: '80px 20px',
          textAlign: 'center',
        }}
      >
        <div className="container-custom">
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 700,
              color: 'white',
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            Expert Assistance With Your Buggy Needs
          </h2>
          <p
            style={{
              fontSize: 16,
              color: 'rgba(255,255,255,0.85)',
              maxWidth: 560,
              margin: '0 auto 32px',
              lineHeight: 1.7,
            }}
          >
            Whether you&apos;re looking to rent, buy, or maintain — our team of
            experts is ready to help you find the perfect solution.
          </p>
          <Link
            href="/contact"
            className="btn-primary"
            style={{
              background: 'white',
              color: 'var(--primary-dark)',
              fontSize: 15,
              padding: '16px 36px',
            }}
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
