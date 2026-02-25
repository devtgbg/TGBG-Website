interface TestimonialCardProps {
  quote: string;
  name: string;
  role?: string;
  rating?: number;
}

export default function TestimonialCard({
  quote,
  name,
  role,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div
      className="card"
      style={{
        padding: 32,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Quote icon */}
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 'var(--radius-sm)',
          background: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 16,
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
        </svg>
      </div>

      {/* Stars */}
      <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={i < rating ? '#FFB800' : '#E0E0E0'}
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p
        style={{
          fontSize: 14,
          color: 'var(--text-secondary)',
          lineHeight: 1.8,
          flex: 1,
          fontStyle: 'italic',
          marginBottom: 20,
        }}
      >
        &ldquo;{quote}&rdquo;
      </p>

      {/* Author */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-full)',
            background:
              'linear-gradient(135deg, var(--primary-light) 0%, #d4edda 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            color: 'var(--primary)',
            fontSize: 16,
          }}
        >
          {name.charAt(0)}
        </div>
        <div>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 14,
              fontWeight: 600,
              textTransform: 'uppercase',
            }}
          >
            {name}
          </p>
          {role && (
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{role}</p>
          )}
        </div>
      </div>
    </div>
  );
}
