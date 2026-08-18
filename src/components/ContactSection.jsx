import React, { useState } from 'react';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceNeeded: 'Software Development',
    budgetRange: '₹2 Lakhs - ₹10 Lakhs ($2.5k - $12k)',
    message: '',
    referralSource: 'LinkedIn / Social Media'
  });

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = 'UNAI-REQ-' + Math.floor(100000 + Math.random() * 900000);
    setTicketId(id);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--bg-white)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="unai-tag">
            <span>Contact Us</span>
          </div>
          <h2 className="unai-section-title">
            Get in Touch — We'd Love to Hear From You
          </h2>
          <p className="unai-section-desc">
            Whether you have a project in mind, need consulting advice, or just want to explore how we can help — reach out. Our team responds within 24 hours.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.25fr 1fr',
          gap: '3.5rem',
          alignItems: 'start'
        }} className="contact-grid">
          
          {/* Contact Form (Section 11.2) */}
          <div className="unai-card contact-card-box" style={{ padding: '2.5rem' }}>
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.5rem' }}>
                  Send an Inquiry
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-two-col">
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Anand Kumar"
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address *</label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. anand@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-two-col">
                  <div>
                    <label style={labelStyle}>Phone Number (Optional)</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Company / Organization (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. TechCorp Solutions"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                {/* Service Needed (All 10 services dropdown) */}
                <div>
                  <label style={labelStyle}>Service Needed *</label>
                  <select
                    required
                    value={formState.serviceNeeded}
                    onChange={(e) => setFormState({ ...formState, serviceNeeded: e.target.value })}
                    style={inputStyle}
                  >
                    <option>01. Software Development</option>
                    <option>02. IT Consulting & Digital Transformation</option>
                    <option>03. Business & Strategy Consulting</option>
                    <option>04. Digital Marketing Services</option>
                    <option>05. Interview Training & Career Services</option>
                    <option>06. Data Analytics & Business Intelligence</option>
                    <option>07. HR & Recruitment Consulting</option>
                    <option>08. Financial & Risk Consulting</option>
                    <option>09. Operations Consulting</option>
                    <option>10. AI & Innovation Consulting [Premium]</option>
                  </select>
                </div>

                {/* Budget Range & Referral */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-two-col">
                  <div>
                    <label style={labelStyle}>Budget Range (Optional)</label>
                    <select
                      value={formState.budgetRange}
                      onChange={(e) => setFormState({ ...formState, budgetRange: e.target.value })}
                      style={inputStyle}
                    >
                      <option>Under ₹2 Lakhs (&lt;$2.5k)</option>
                      <option>₹2 Lakhs - ₹10 Lakhs ($2.5k - $12k)</option>
                      <option>₹10 Lakhs - ₹50 Lakhs ($12k - $60k)</option>
                      <option>₹50 Lakhs+ ($60k+ Enterprise)</option>
                      <option>Flexible / To be discussed</option>
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>How did you hear about us? (Optional)</label>
                    <select
                      value={formState.referralSource}
                      onChange={(e) => setFormState({ ...formState, referralSource: e.target.value })}
                      style={inputStyle}
                    >
                      <option>LinkedIn / Social Media</option>
                      <option>Google Search</option>
                      <option>UNAI TECH Ecosystem</option>
                      <option>Client / Colleague Referral</option>
                      <option>College / Campus Event</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label style={labelStyle}>Project Description / Message *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your project requirements, goals, or consulting questions..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-unai btn-unai-primary"
                  style={{ width: '100%', padding: '0.95rem' }}
                >
                  Send Message →
                </button>

              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }} className="animate-in">
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--unai-gradient)',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  marginBottom: '1rem'
                }}>
                  ✓
                </div>

                <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>
                  Thank you, {formState.fullName}!
                </h3>

                <p style={{ fontSize: '1rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  Your inquiry regarding <strong>{formState.serviceNeeded}</strong> has been logged. Our consulting team will respond to <strong>{formState.email}</strong> within 24 business hours.
                </p>

                <div style={{
                  display: 'inline-block',
                  padding: '0.4rem 1.25rem',
                  backgroundColor: 'var(--bg-offwhite)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: 'var(--radius-sm)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  color: 'var(--secondary-indigo)',
                  fontWeight: 700,
                  marginBottom: '2rem'
                }}>
                  Reference ID: {ticketId}
                </div>

                <div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-unai btn-unai-secondary"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Contact Details & Map (Section 11.3 & 11.4) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            
            <div className="unai-card contact-card-box" style={{ padding: '2.25rem' }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '1.5rem' }}>
                Contact Information
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.95rem' }}>
                <div>
                  <strong style={{ color: 'var(--primary-navy)', display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                    Email
                  </strong>
                  <a href="mailto:contact@unaiconsultancy.com" style={{ color: 'var(--secondary-indigo)', textDecoration: 'none', fontWeight: 600 }}>
                    contact@unaiconsultancy.com
                  </a>
                </div>

                <div>
                  <strong style={{ color: 'var(--primary-navy)', display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                    HQ Location
                  </strong>
                  <span style={{ color: 'var(--text-body)' }}>
                    Chennai, Tamil Nadu, India
                  </span>
                </div>

                <div>
                  <strong style={{ color: 'var(--primary-navy)', display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                    Business Hours
                  </strong>
                  <span style={{ color: 'var(--text-body)' }}>
                    Monday – Saturday: 9:00 AM – 7:00 PM IST
                  </span>
                </div>

                <div>
                  <strong style={{ color: 'var(--primary-navy)', display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                    Response Guarantee
                  </strong>
                  <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
                    Within 24 business hours
                  </span>
                </div>

                <div>
                  <strong style={{ color: 'var(--primary-navy)', display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', marginBottom: '0.35rem' }}>
                    Social Channels
                  </strong>
                  <div style={{ display: 'flex', gap: '1rem', color: 'var(--secondary-indigo)', fontWeight: 600, fontSize: '0.85rem' }}>
                    <span style={{ cursor: 'pointer' }}>LinkedIn</span>
                    <span>·</span>
                    <span style={{ cursor: 'pointer' }}>Instagram</span>
                    <span>·</span>
                    <span style={{ cursor: 'pointer' }}>Twitter / X</span>
                    <span>·</span>
                    <span style={{ cursor: 'pointer' }}>YouTube</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 11.4: Google Maps Embed (Chennai, India) */}
            <div style={{
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-sm)',
              height: '300px',
              width: '100%',
              backgroundColor: 'var(--bg-offwhite)'
            }}>
              <iframe
                title="UNAI Consultancy HQ Location - Chennai"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.88653909205!2d80.06892534571994!3d13.047525482329389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, width: '100%', height: '100%', display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 600px) {
          .form-two-col {
            grid-template-columns: 1fr !important;
          }
          .contact-card-box {
            padding: 1.35rem 1.15rem !important;
            width: 100% !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>
    </section>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: '0.825rem',
  fontWeight: 700,
  color: 'var(--primary-navy)',
  marginBottom: '0.35rem',
  fontFamily: 'var(--font-sans)'
};

const inputStyle = {
  width: '100%',
  padding: '0.75rem 0.9rem',
  fontSize: '0.925rem',
  color: 'var(--text-rich-dark)',
  backgroundColor: '#ffffff',
  border: '1px solid var(--border-medium)',
  borderRadius: 'var(--radius-sm)',
  outline: 'none',
  fontFamily: 'var(--font-sans)',
  transition: 'border-color var(--transition-fast)'
};
