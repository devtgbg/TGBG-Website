'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { socialLinks } from '@/data/socials';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/fleet', label: 'Fleet' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Pre-header strip */}
      <div
        className="pre-header-strip"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1001,
          background: 'var(--dark)',
          color: 'white',
          fontSize: 12,
          height: isScrolled ? 0 : 32,
          overflow: 'hidden',
          transition: 'height 0.3s ease',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '0 20px',
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span style={{ opacity: 0.9 }}>+971 542 249 905</span>
            <span style={{ margin: '0 8px', opacity: 0.3 }}>|</span>
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span style={{ opacity: 0.9 }}>info@golfbuggyguy.com</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                style={{
                  color: 'white',
                  opacity: 0.7,
                  transition: 'opacity 0.2s',
                  display: 'flex',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.7';
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <header
        style={{
          position: 'fixed',
          top: isScrolled ? 0 : 32,
          left: 0,
          right: 0,
          zIndex: 1000,
          background: isScrolled ? 'rgba(255,255,255,0.95)' : 'white',
          backdropFilter: isScrolled ? 'blur(20px)' : 'none',
          boxShadow: isScrolled ? 'var(--shadow-md)' : 'var(--shadow-sm)',
          transition: 'all 0.3s ease',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '0 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 72,
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
            }}
          >
            <img
              src="/images/logo.png"
              alt="The Golf Buggy Guy"
              width={44}
              height={44}
              style={{ objectFit: 'contain' }}
            />
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: 20,
                  fontWeight: 900,
                  color: '#309346',
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                }}
              >
                The{' '}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: 20,
                  fontWeight: 900,
                  color: '#2a3a2f',
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                }}
              >
                Golf{' '}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: 20,
                  fontWeight: 900,
                  color: '#1c6635',
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                }}
              >
                Buggy{' '}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: 20,
                  fontWeight: 900,
                  color: '#309346',
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                }}
              >
                Guy
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
            }}
            className="desktop-nav"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  textDecoration: 'none',
                  fontFamily: 'var(--font-heading)',
                  fontSize: 14,
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color:
                    pathname === link.href
                      ? 'var(--primary)'
                      : 'var(--text-primary)',
                  borderBottom:
                    pathname === link.href
                      ? '2px solid var(--primary)'
                      : '2px solid transparent',
                  paddingBottom: 4,
                  transition: 'all 0.2s ease',
                }}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn-secondary"
              style={{ padding: '10px 20px', fontSize: 13 }}
            >
              Get a Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-menu-btn"
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 8,
            }}
            aria-label="Toggle menu"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="2"
            >
              {isMenuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 32,
          }}
        >
          <button
            onClick={() => setIsMenuOpen(false)}
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 8,
            }}
            aria-label="Close menu"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              style={{
                textDecoration: 'none',
                fontFamily: 'var(--font-heading)',
                fontSize: 32,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color:
                  pathname === link.href
                    ? 'var(--primary)'
                    : 'var(--text-primary)',
                transition: 'color 0.2s ease',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {/* Spacer for fixed header */}
      <div style={{ height: 72 }} />

      <style jsx global>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
