import React, { useState, useEffect } from 'react';

export default function ConsultationModal({ isOpen, onClose, initialSubject }) {
  const [booking, setBooking] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    consultationType: '30-min Free Discovery Call',
    serviceNeeded: '10. AI & Innovation Consulting [Premium]',
    preferredDate: '',
    preferredTime: '11:00 AM IST',
    notes: ''
  });

  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (initialSubject) {
      setBooking((prev) => ({ ...prev, notes: `Interest area: ${initialSubject}` }));
    }
  }, [initialSubject]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const id = 'UNAI-CAL-' + Math.floor(100000 + Math.random() * 900000);
    setBookingRef(id);
    setConfirmed(true);
  };

  const handleResetAndClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(11, 15, 47, 0.7)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        width: '100%',
        maxWidth: '680px',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lift)',
        border: '1px solid var(--border-medium)',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative'
      }} className="animate-in">
        
        {/* Header */}
        <div style={{
          padding: '1.5rem 2rem',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'var(--bg-offwhite)'
        }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--secondary-indigo)' }}>
              Appointment Booking
            </div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary-navy)', marginTop: '0.2rem' }}>
              Schedule Your Consultation Session
            </h3>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-sm)',
              width: '32px',
              height: '32px',
              cursor: 'pointer',
              fontWeight: 700,
              color: 'var(--primary-navy)'
            }}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '2rem' }}>
          {!confirmed ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              
              {/* Call Type Selector (Section 13.2) */}
              <div>
                <label style={labelStyle}>Select Consultation Type</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.65rem' }} className="modal-call-types">
                  {['30-min Free Discovery Call', '60-min Strategy Session', 'Project Scoping Call'].map((type) => {
                    const isSelected = booking.consultationType === type;
                    return (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setBooking({ ...booking, consultationType: type })}
                        style={{
                          padding: '0.65rem 0.5rem',
                          backgroundColor: isSelected ? 'var(--primary-navy)' : '#ffffff',
                          color: isSelected ? '#ffffff' : 'var(--primary-navy)',
                          border: '1px solid',
                          borderColor: isSelected ? 'var(--primary-navy)' : 'var(--border-medium)',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.775rem',
                          fontWeight: 700,
                          cursor: 'pointer'
                        }}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="modal-two-col">
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Ramesh Krishnan"
                    value={booking.fullName}
                    onChange={(e) => setBooking({ ...booking, fullName: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Corporate / Personal Email *</label>
                  <input
                    required
                    type="email"
                    placeholder="e.g. ramesh@enterprise.com"
                    value={booking.email}
                    onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="modal-two-col">
                <div>
                  <label style={labelStyle}>Phone Number *</label>
                  <input
                    required
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={booking.phone}
                    onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Company / Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. Acme Innovations"
                    value={booking.company}
                    onChange={(e) => setBooking({ ...booking, company: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Target Service Practice</label>
                <select
                  value={booking.serviceNeeded}
                  onChange={(e) => setBooking({ ...booking, serviceNeeded: e.target.value })}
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="modal-two-col">
                <div>
                  <label style={labelStyle}>Preferred Date</label>
                  <input
                    type="date"
                    value={booking.preferredDate}
                    onChange={(e) => setBooking({ ...booking, preferredDate: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Preferred Slot (IST)</label>
                  <select
                    value={booking.preferredTime}
                    onChange={(e) => setBooking({ ...booking, preferredTime: e.target.value })}
                    style={inputStyle}
                  >
                    <option>10:00 AM – 10:30 AM IST</option>
                    <option>11:30 AM – 12:00 PM IST</option>
                    <option>02:30 PM – 03:00 PM IST</option>
                    <option>04:00 PM – 04:30 PM IST</option>
                    <option>05:30 PM – 06:00 PM IST</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Discussion Topics or Objectives</label>
                <textarea
                  rows={3}
                  placeholder="Outline key project objectives, tech stack, or consulting challenges..."
                  value={booking.notes}
                  onChange={(e) => setBooking({ ...booking, notes: e.target.value })}
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '0.5rem' }}>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-unai btn-unai-secondary"
                  style={{ padding: '0.75rem 1.25rem' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-unai btn-unai-primary"
                  style={{ padding: '0.75rem 1.75rem' }}
                >
                  Confirm & Reserve Slot
                </button>
              </div>

            </form>
          ) : (
            <div style={{ textAlign: 'center', padding: '1.5rem 1rem' }} className="animate-in">
              <div style={{
                width: '54px',
                height: '54px',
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

              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.75rem' }}>
                Consultation Reserved!
              </h3>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-body)', maxWidth: '480px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
                Thank you, <strong>{booking.fullName}</strong>. Your <strong>{booking.consultationType}</strong> regarding <strong>{booking.serviceNeeded}</strong> has been confirmed. An invitation has been dispatched to <strong>{booking.email}</strong>.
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
                marginBottom: '1.75rem'
              }}>
                Session Booking Ref: {bookingRef}
              </div>

              <div>
                <button
                  onClick={handleResetAndClose}
                  className="btn-unai btn-unai-primary"
                >
                  Return to Website
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

      <style>{`
        @media (max-width: 600px) {
          .modal-two-col {
            grid-template-columns: 1fr !important;
          }
          .modal-call-types {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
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
  fontFamily: 'var(--font-sans)'
};
