'use client';

import { useState, FormEvent } from 'react';
import SectionHeader from '@/components/SectionHeader';
import { socialLinks } from '@/data/socials';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    setIsSubmitted(true);
  };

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
            Contact Us For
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
            Expert Assistance
            <br />
            With Your Buggy Needs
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
            Whether you&apos;re looking to rent, buy, or maintain — our team of
            experts is ready to guide you to the perfect solution.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section style={{ padding: '48px 0 0' }}>
        <div className="container-custom">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 20,
              marginTop: -60,
              position: 'relative',
              zIndex: 10,
            }}
          >
            {[
              {
                icon: (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                ),
                title: 'Call Us',
                detail: '+971 542 249 905',
                sub: 'Mon - Sat, 9am - 6pm',
              },
              {
                icon: (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
                title: 'Email Us',
                detail: 'info@golfbuggyguy.com',
                sub: 'We reply within 24 hours',
              },
              {
                icon: (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                title: 'Visit Us',
                detail: 'Dubai, UAE',
                sub: 'By appointment only',
              },
              {
                icon: (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="2"
                  >
                    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
                  </svg>
                ),
                title: 'WhatsApp',
                detail: '+971 542 249 905',
                sub: 'Quick responses',
              },
            ].map((contact) => (
              <div
                key={contact.title}
                className="card"
                style={{ padding: 24, textAlign: 'center' }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--primary-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 14px',
                  }}
                >
                  {contact.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 14,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: 6,
                  }}
                >
                  {contact.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: 4,
                  }}
                >
                  {contact.detail}
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                  {contact.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Follow Us */}
      <section style={{ padding: '32px 0' }}>
        <div className="container-custom" style={{ textAlign: 'center' }}>
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 13,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: 'var(--text-muted)',
              marginBottom: 16,
            }}
          >
            Follow Us
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 16,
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
                  width: 44,
                  height: 44,
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--primary-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s, transform 0.2s',
                  textDecoration: 'none',
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="var(--primary)"
                >
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section">
        <div className="container-custom">
          <div
            className="grid-responsive-2col"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: 60,
              alignItems: 'start',
            }}
          >
            {/* Form */}
            <div>
              <SectionHeader
                label="Get in Touch"
                title="Send Us a Message"
                align="left"
              />

              {isSubmitted ? (
                <div
                  style={{
                    padding: 48,
                    textAlign: 'center',
                    background: 'var(--success-light)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid #10b98140',
                  }}
                >
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 24,
                      marginBottom: 12,
                      textTransform: 'uppercase',
                    }}
                  >
                    Message Sent!
                  </h3>
                  <p
                    style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}
                  >
                    Thank you for reaching out. Our team will get back to you
                    within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 16,
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: 13,
                          fontWeight: 500,
                          color: 'var(--text-secondary)',
                          marginBottom: 6,
                        }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="John Doe"
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                          fontSize: 14,
                          outline: 'none',
                          transition: 'border-color 0.2s',
                          background: 'var(--bg-secondary)',
                        }}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: 13,
                          fontWeight: 500,
                          color: 'var(--text-secondary)',
                          marginBottom: 6,
                        }}
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="john@example.com"
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                          fontSize: 14,
                          outline: 'none',
                          transition: 'border-color 0.2s',
                          background: 'var(--bg-secondary)',
                        }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 16,
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: 13,
                          fontWeight: 500,
                          color: 'var(--text-secondary)',
                          marginBottom: 6,
                        }}
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+971 5XX XXX XXXX"
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                          fontSize: 14,
                          outline: 'none',
                          background: 'var(--bg-secondary)',
                        }}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: 13,
                          fontWeight: 500,
                          color: 'var(--text-secondary)',
                          marginBottom: 6,
                        }}
                      >
                        Service Interested In
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        style={{
                          width: '100%',
                          padding: '14px 16px',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                          fontSize: 14,
                          outline: 'none',
                          background: 'var(--bg-secondary)',
                          color: formData.service
                            ? 'var(--text-primary)'
                            : 'var(--text-muted)',
                        }}
                      >
                        <option value="">Select a service</option>
                        <option value="rental">Buggy Rental</option>
                        <option value="sale">Buggy Purchase</option>
                        <option value="amc">AMC Contract</option>
                        <option value="parts">Parts & Accessories</option>
                        <option value="corporate">Corporate Solutions</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: 13,
                        fontWeight: 500,
                        color: 'var(--text-secondary)',
                        marginBottom: 6,
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us about your buggy needs..."
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border)',
                        fontSize: 14,
                        outline: 'none',
                        resize: 'vertical',
                        fontFamily: 'inherit',
                        background: 'var(--bg-secondary)',
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      width: '100%',
                      justifyContent: 'center',
                      fontSize: 15,
                      padding: 16,
                    }}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Right Side - Info */}
            <div>
              <SectionHeader
                label="Why Contact Us"
                title="We're Here to Help"
                align="left"
              />
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
              >
                {[
                  {
                    title: 'Quick Response',
                    description:
                      'Our team responds to all inquiries within 24 hours. For urgent needs, call or WhatsApp us directly.',
                    icon: '⚡',
                  },
                  {
                    title: 'Expert Consultation',
                    description:
                      "Get personalized advice from our buggy experts. We'll help you find the perfect solution for your specific needs.",
                    icon: '💡',
                  },
                  {
                    title: 'No Obligation Quote',
                    description:
                      'Receive a detailed, transparent quote with no hidden fees. We believe in honest pricing and clear communication.',
                    icon: '📋',
                  },
                  {
                    title: 'After-Sales Support',
                    description:
                      "Our relationship doesn't end at delivery. Enjoy ongoing support, maintenance, and parts availability.",
                    icon: '🛡️',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    style={{
                      display: 'flex',
                      gap: 16,
                      padding: 20,
                      background: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-md)',
                    }}
                  >
                    <div style={{ fontSize: 28, flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <h4
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 15,
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          marginBottom: 4,
                        }}
                      >
                        {item.title}
                      </h4>
                      <p
                        style={{
                          fontSize: 13,
                          color: 'var(--text-secondary)',
                          lineHeight: 1.7,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <style jsx>{`
            @media (max-width: 768px) {
              section > div > div:first-child {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </div>
      </section>

      {/* Google Maps */}
      <section
        style={{
          height: 400,
          borderTop: '1px solid var(--border)',
          position: 'relative',
        }}
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.1!2d55.2018775!3d25.0287666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6da34a2ed8eb%3A0x10ef0159d383dd59!2sThe%20Golf%20Buggy%20Guy!5e0!3m2!1sen!2sae!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="The Golf Buggy Guy — Location"
        />
        <a
          href="https://www.google.com/maps/place/The+Golf+Buggy+Guy/@25.0287714,55.1993026,17z/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            position: 'absolute',
            bottom: 16,
            right: 16,
            background: 'white',
            padding: '10px 16px',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-md)',
            fontSize: 13,
            fontWeight: 600,
            color: 'var(--primary)',
            textDecoration: 'none',
            fontFamily: 'var(--font-heading)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          Get Directions →
        </a>
      </section>
    </>
  );
}
