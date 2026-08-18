import React, { useState, useEffect } from 'react';

const searchableIndex = [
  { title: 'Enterprise AI Strategy & Capital Allocation', category: 'Capabilities', link: '#what-we-do' },
  { title: 'Sovereign & Private LLM Deployment', category: 'Capabilities', link: '#what-we-do' },
  { title: 'Deterministic Multi-Agent Workflows', category: 'Capabilities', link: '#what-we-do' },
  { title: 'EU AI Act & Global Regulatory Certification', category: 'Capabilities', link: '#what-we-do' },
  { title: 'Banking & Financial Markets Practice', category: 'Industries', link: '#industries' },
  { title: 'Life Sciences & Healthcare Practice', category: 'Industries', link: '#industries' },
  { title: 'Manufacturing & Industrial AI Practice', category: 'Industries', link: '#industries' },
  { title: 'Energy & Utilities Optimization', category: 'Industries', link: '#industries' },
  { title: 'Tier-1 European Bank Risk Transformation Case', category: 'Client Stories', link: '#stories' },
  { title: 'Global BioPharma Clinical Trial Acceleration Case', category: 'Client Stories', link: '#stories' },
  { title: 'The 2026 Sovereign Enterprise AI Index', category: 'Insights', link: '#insights' },
  { title: 'Enterprise AI Maturity & Readiness Diagnostic', category: 'Audit Tools', link: '#diagnostic' },
  { title: 'Global Delivery Network & Office Hubs', category: 'About Us', link: '#scale' },
  { title: 'Executive Leadership & Advisory Council', category: 'About Us', link: '#leadership' }
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim() === '' 
    ? searchableIndex.slice(0, 6) 
    : searchableIndex.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) || 
        item.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(0, 17, 44, 0.65)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      padding: '4rem 1.5rem'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        width: '100%',
        maxWidth: '640px',
        borderRadius: 'var(--radius-xs)',
        boxShadow: 'var(--shadow-mega)',
        border: '1px solid var(--border-card)',
        overflow: 'hidden'
      }} className="animate-in">
        
        {/* Search Input Box */}
        <div style={{
          padding: '1.25rem 1.75rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <span style={{ fontSize: '1rem', color: 'var(--tcs-navy-800)', fontWeight: 700 }}>🔍</span>
          <input
            autoFocus
            type="text"
            placeholder="Search practices, industries, research, or cases..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              fontSize: '1.1rem',
              color: 'var(--tcs-navy-950)',
              fontFamily: 'var(--font-sans)',
              backgroundColor: 'transparent'
            }}
          />
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-xs)',
              padding: '0.25rem 0.6rem',
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              cursor: 'pointer'
            }}
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div style={{ padding: '1rem 0', maxHeight: '380px', overflowY: 'auto' }}>
          <div style={{ padding: '0.5rem 1.75rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            {query.trim() === '' ? 'Quick Links' : `Search Results (${filtered.length})`}
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: '2rem 1.75rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No matches found for "{query}".
            </div>
          ) : (
            filtered.map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                onClick={onClose}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 1.75rem',
                  textDecoration: 'none',
                  borderBottom: '1px solid var(--bg-surface)',
                  transition: 'background-color var(--transition-fast)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-surface)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <span style={{ fontSize: '0.925rem', color: 'var(--tcs-navy-950)', fontWeight: 600 }}>
                  {item.title}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--tcs-navy-700)', textTransform: 'uppercase', backgroundColor: 'var(--bg-tint)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-xs)' }}>
                  {item.category}
                </span>
              </a>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
