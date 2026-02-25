import Link from 'next/link';
import SectionHeader from '@/components/SectionHeader';

export const metadata = {
  title: 'About | The Golf Buggy Guy — Our Story & Mission',
  description:
    'Learn about The Golf Buggy Guy — your trusted partner for premium buggy rentals, sales, and services.',
};

export default function AboutPage() {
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
            Our Story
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
            About The Golf Buggy Guy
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
            Dedicated to delivering premium buggy solutions with integrity,
            quality, and exceptional service.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section">
        <div
          className="container-custom grid-responsive-2col"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 60,
            alignItems: 'center',
          }}
        >
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #e8f0eb 0%, #d4edda 100%)',
              height: 420,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div style={{ textAlign: 'center', color: 'var(--primary)' }}>
              <svg
                width="120"
                height="120"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.3"
              >
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 00-3-3.87" />
                <path d="M16 3.13a4 4 0 010 7.75" />
              </svg>
              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 14,
                  opacity: 0.4,
                  textTransform: 'uppercase',
                  marginTop: 8,
                }}
              >
                Our Team
              </p>
            </div>
          </div>

          <div>
            <SectionHeader
              label="Who We Are"
              title="Our Journey"
              align="left"
            />
            <p
              style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                marginBottom: 20,
              }}
            >
              The Golf Buggy Guy was founded with a simple mission: to provide
              the highest quality golf buggies and services to both personal and
              corporate customers. What started as a passion for quality
              vehicles has grown into a full-service buggy enterprise.
            </p>
            <p
              style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                marginBottom: 20,
              }}
            >
              We source our buggies from the world&apos;s leading manufacturers,
              customize them to perfection, and deliver them with the assurance
              of comprehensive AMC (Annual Maintenance Contract) support. Our
              commitment to excellence drives everything we do.
            </p>
            <p
              style={{
                fontSize: 15,
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
              }}
            >
              From golf courses and luxury resorts to corporate campuses and
              private estates, our buggies are trusted by clients who demand
              nothing but the best.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container-custom">
          <SectionHeader label="Our Foundation" title="Mission & Values" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 24,
            }}
          >
            {[
              {
                icon: '🏆',
                title: 'Quality First',
                description:
                  'Every buggy we offer undergoes a rigorous multi-point inspection process. We never compromise on quality, ensuring each vehicle meets the highest industry standards.',
              },
              {
                icon: '🤝',
                title: 'Customer Trust',
                description:
                  'We build lasting relationships with our clients through transparency, integrity, and consistent service. Your trust is our most valued asset.',
              },
              {
                icon: '🔧',
                title: 'Expert Service',
                description:
                  'Our team of certified technicians brings decades of combined experience. From routine maintenance to complex customizations, we handle it all with precision.',
              },
              {
                icon: '🌍',
                title: 'Sustainability',
                description:
                  "We're committed to eco-friendly practices. Our electric buggies, battery recycling programs, and sustainable business operations reflect our responsibility to the planet.",
              },
            ].map((value) => (
              <div
                key={value.title}
                className="card"
                style={{ padding: 32, textAlign: 'center' }}
              >
                <div style={{ fontSize: 40, marginBottom: 16 }}>
                  {value.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 18,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    marginBottom: 12,
                  }}
                >
                  {value.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                  }}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container-custom">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 32,
              textAlign: 'center',
            }}
          >
            {[
              { number: '500+', label: 'Buggies Delivered' },
              { number: '200+', label: 'Happy Clients' },
              { number: '50+', label: 'Corporate Partners' },
              { number: '5+', label: 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label}>
                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 48,
                    fontWeight: 700,
                    color: 'var(--primary)',
                    marginBottom: 8,
                  }}
                >
                  {stat.number}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section section-alt">
        <div className="container-custom">
          <SectionHeader
            label="Our Edge"
            title="Why Choose The Golf Buggy Guy"
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 20,
            }}
          >
            {[
              'Certified & inspected premium buggies',
              'Comprehensive AMC maintenance contracts',
              'Flexible rental & purchase options',
              'Nationwide delivery & setup',
              '24/7 customer support',
              'Corporate fleet management',
              'Genuine OEM parts & accessories',
              'Eco-friendly electric vehicles',
              'Competitive pricing guarantee',
            ].map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '16px 20px',
                  background: 'white',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border)',
                  fontSize: 14,
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </div>
            ))}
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
            Ready to Partner With Us?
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
            Whether you&apos;re an individual looking for the perfect buggy or a
            business seeking fleet solutions, we&apos;re here to help.
          </p>
          <div
            style={{
              display: 'flex',
              gap: 16,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link
              href="/contact"
              className="btn-primary"
              style={{ background: 'white', color: 'var(--primary-dark)' }}
            >
              Get in Touch
            </Link>
            <Link
              href="/fleet"
              className="btn-outline"
              style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}
            >
              Browse Fleet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
