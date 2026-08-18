import React, { useState, useEffect } from 'react';

export default function JobModal({ isOpen, onClose, roleTitle }) {
  const [candidate, setCandidate] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: roleTitle || 'Full Stack Developer (React + Node.js)',
    experience: '2-5 Years',
    portfolioUrl: '',
    coverNote: ''
  });

  const [applied, setApplied] = useState(false);
  const [appId, setAppId] = useState('');

  useEffect(() => {
    if (roleTitle) {
      setCandidate(prev => ({ ...prev, role: roleTitle }));
    }
  }, [roleTitle]);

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
    const id = 'UNAI-APP-' + Math.floor(100000 + Math.random() * 900000);
    setAppId(id);
    setApplied(true);
  };

  const handleResetAndClose = () => {
    setApplied(false);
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
        maxWidth: '640px',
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
              Career Application
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary-navy)', marginTop: '0.2rem' }}>
              Apply for {candidate.role}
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
          {!applied ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="modal-two-col">
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Priya Sharma"
                    value={candidate.fullName}
                    onChange={(e) => setCandidate({ ...candidate, fullName: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input
                    required
                    type="email"
                    placeholder="e.g. priya@gmail.com"
                    value={candidate.email}
                    onChange={(e) => setCandidate({ ...candidate, email: e.target.value })}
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
                    value={candidate.phone}
                    onChange={(e) => setCandidate({ ...candidate, phone: e.target.value })}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Experience Level</label>
                  <select
                    value={candidate.experience}
                    onChange={(e) => setCandidate({ ...candidate, experience: e.target.value })}
                    style={inputStyle}
                  >
                    <option>Fresh Graduate / Entry-Level</option>
                    <option>1-3 Years Experience</option>
                    <option>3-6 Years Experience</option>
                    <option>6+ Years Senior</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={labelStyle}>LinkedIn / Portfolio / GitHub Link</label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/... or github.com/..."
                  value={candidate.portfolioUrl}
                  onChange={(e) => setCandidate({ ...candidate, portfolioUrl: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={labelStyle}>Resume Upload (PDF / Docx)</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  style={{ ...inputStyle, padding: '0.5rem' }}
                />
              </div>

              <div>
                <label style={labelStyle}>Cover Note & Why UNAI?</label>
                <textarea
                  rows={3}
                  placeholder="Tell us a little about your background and why you want to build with UNAI Consultancy..."
                  value={candidate.coverNote}
                  onChange={(e) => setCandidate({ ...candidate, coverNote: e.target.value })}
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
                  Submit Application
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
                Application Received!
              </h3>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-body)', maxWidth: '440px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
                Thank you, <strong>{candidate.fullName}</strong>. Our talent team will review your application for the <strong>{candidate.role}</strong> position and reach out within 3 business days.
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
                Applicant Ref: {appId}
              </div>

              <div>
                <button
                  onClick={handleResetAndClose}
                  className="btn-unai btn-unai-primary"
                >
                  Close Window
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
