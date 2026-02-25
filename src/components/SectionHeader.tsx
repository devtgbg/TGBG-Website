interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = 'center',
  light = false,
}: SectionHeaderProps) {
  return (
    <div style={{ textAlign: align, marginBottom: 48 }}>
      {label && (
        <p
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 13,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: light ? 'rgba(255,255,255,0.7)' : 'var(--primary)',
            marginBottom: 8,
          }}
        >
          {label}
        </p>
      )}
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(28px, 4vw, 42px)',
          fontWeight: 700,
          color: light ? 'white' : 'var(--text-primary)',
          textTransform: 'uppercase',
          marginBottom: 12,
        }}
      >
        {title}
      </h2>
      {/* Decorative Stripes */}
      <div
        className="stripes"
        style={{
          justifyContent: align === 'center' ? 'center' : 'flex-start',
          marginBottom: description ? 16 : 0,
        }}
      >
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
      {description && (
        <p
          style={{
            fontSize: 15,
            color: light ? 'rgba(255,255,255,0.8)' : 'var(--text-secondary)',
            maxWidth: 600,
            margin: align === 'center' ? '0 auto' : undefined,
            lineHeight: 1.7,
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
