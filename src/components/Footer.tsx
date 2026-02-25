import Link from 'next/link';
import { socialLinks } from '@/data/socials';

export default function Footer() {
  return (
    <footer>
      {/* Newsletter Section */}
      <section
        style={{
          background:
            'linear-gradient(135deg, #2a3a2f 0%, #1c6635 50%, #309346 100%)',
          padding: '48px 20px',
          color: 'white',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 28,
                fontWeight: 700,
                marginBottom: 8,
                textTransform: 'uppercase',
              }}
            >
              Get Ahead of the Game
            </h3>
            <p style={{ opacity: 0.8, fontSize: 15 }}>
              Subscribe for exclusive deals, new arrivals, and buggy tips.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <input
              type="email"
              placeholder="Email Address"
              style={{
                padding: '14px 20px',
                borderRadius: 'var(--radius-md)',
                border: 'none',
                fontSize: 14,
                width: 280,
                outline: 'none',
                background: 'rgba(255,255,255,0.15)',
                color: 'white',
                backdropFilter: 'blur(10px)',
              }}
            />
            <button
              className="btn-primary"
              style={{ background: 'white', color: '#1c6635' }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Referral Banner */}
      <section
        style={{
          background: 'var(--bg-secondary)',
          padding: '20px',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 20 }}>🏆</span>
            <div>
              <strong style={{ fontSize: 14 }}>Earn with Referrals</strong>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                Refer a friend and earn rewards on every successful deal.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="btn-outline"
            style={{ padding: '8px 20px', fontSize: 12 }}
          >
            Refer Now
          </Link>
        </div>
      </section>

      {/* Main Footer */}
      <div
        style={{
          background: 'white',
          padding: '60px 20px 30px',
          borderTop: '1px solid var(--border)',
        }}
      >
        <div
          className="footer-columns"
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            gap: 30,
            flexWrap: 'wrap',
          }}
        >
          {/* Company Info */}
          <div style={{ maxWidth: 220, flexShrink: 0 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 16,
              }}
            >
              <img
                src="/images/logo.png"
                alt="The Golf Buggy Guy"
                width={40}
                height={40}
                style={{ objectFit: 'contain' }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: 18,
                  fontWeight: 900,
                  textTransform: 'uppercase',
                }}
              >
                <span style={{ color: '#309346' }}>The </span>
                <span style={{ color: '#2a3a2f' }}>Golf </span>
                <span style={{ color: '#1c6635' }}>Buggy </span>
                <span style={{ color: '#309346' }}>Guy</span>
              </span>
            </div>
            <p
              style={{
                fontSize: 14,
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
              }}
            >
              Your trusted partner for premium golf buggy solutions. From
              rentals to sales, maintenance to parts — we&apos;ve got you
              covered.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 20,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Quick Links
            </h4>
            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {[
                { href: '/', label: 'Home' },
                { href: '/fleet', label: 'Our Fleet' },
                { href: '/services', label: 'Services' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      fontSize: 14,
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 20,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Our Services
            </h4>
            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {[
                'Buggy Rentals',
                'Buggy Sales',
                'AMC Contracts',
                'Parts & Accessories',
                'Corporate Solutions',
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="/services"
                    style={{
                      fontSize: 14,
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                    }}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Group of Companies */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 20,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Group of Companies
            </h4>
            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {[
                'Revlon Motor Vehicle Manufacturing LLC',
                'The Golf Buggy Guy Golf Cart LLC SPC',
                'The Golf Buggy Guy Trading LLC OPC',
                'The Golf Buggy Guy For Auto Mechanical Repair LLC',
              ].map((company) => (
                <li
                  key={company}
                  style={{
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {company}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 14,
                fontWeight: 600,
                marginBottom: 20,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Contact Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                  +971 542 249 905
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                  info@golfbuggyguy.com
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                  Dubai, UAE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="footer-bottom-bar"
          style={{
            marginTop: 40,
            paddingTop: 20,
            borderTop: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            © 2026 The Golf Buggy Guy. All Rights Reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                style={{
                  color: 'var(--text-muted)',
                  transition: 'color 0.2s',
                  display: 'flex',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link
              href="#"
              style={{
                fontSize: 13,
                color: 'var(--text-muted)',
                textDecoration: 'none',
              }}
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              style={{
                fontSize: 13,
                color: 'var(--text-muted)',
                textDecoration: 'none',
              }}
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
