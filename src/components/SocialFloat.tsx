'use client';

import { socialLinks } from '@/data/socials';

export default function SocialFloat() {
  return (
    <div
      style={{
        position: 'fixed',
        left: 16,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 900,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: 'white',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            transition: 'all 0.2s ease',
            cursor: 'pointer',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--primary)';
            e.currentTarget.style.borderColor = 'var(--primary)';
            const svg = e.currentTarget.querySelector('svg');
            if (svg) svg.style.fill = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'white';
            e.currentTarget.style.borderColor = '#e2e8f0';
            const svg = e.currentTarget.querySelector('svg');
            if (svg) svg.style.fill = '#475569';
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="#475569"
            style={{ transition: 'fill 0.2s ease' }}
          >
            <path d={social.icon} />
          </svg>
        </a>
      ))}
    </div>
  );
}
