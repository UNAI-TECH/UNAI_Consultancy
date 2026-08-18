import React, { useState } from 'react';

const globalRegions = [
  {
    region: 'Americas',
    hubs: [
      { city: 'New York (Headquarters)', address: '575 Fifth Avenue, 28th Floor, New York, NY 10017', contact: '+1 (212) 555-0190' },
      { city: 'San Francisco (AI Research Lab)', address: '101 California Street, Suite 3400, San Francisco, CA 94111', contact: '+1 (415) 555-0142' },
      { city: 'Toronto (Enterprise Hub)', address: '100 King Street West, Suite 5600, Toronto, ON M5X 1C9', contact: '+1 (416) 555-0178' }
    ]
  },
  {
    region: 'Europe & UK',
    hubs: [
      { city: 'London (EMEA Center)', address: '100 Bishopsgate, Level 19, London EC2N 4AG', contact: '+44 20 7946 0912' },
      { city: 'Zurich (Sovereign Banking Node)', address: 'Bahnhofstrasse 45, 8001 Zürich, Switzerland', contact: '+41 44 668 1200' },
      { city: 'Frankfurt (Compliance Center)', address: 'Taunusanlage 8, 60329 Frankfurt am Main, Germany', contact: '+49 69 5050 440' }
    ]
  },
  {
    region: 'Asia Pacific',
    hubs: [
      { city: 'Singapore (APAC HQ)', address: 'Marina Bay Financial Centre, Tower 2, Singapore 018983', contact: '+65 6789 0123' },
      { city: 'Tokyo (Industrial AI Hub)', address: 'Roppongi Hills Mori Tower, Minato-ku, Tokyo 106-6108', contact: '+81 3 5555 8900' },
      { city: 'Sydney (Regional Center)', address: '1 Farrer Place, Governor Phillip Tower, Sydney NSW 2000', contact: '+61 2 9200 4500' }
    ]
  },
  {
    region: 'Middle East',
    hubs: [
      { city: 'Dubai (DIFC Sovereign Node)', address: 'Gate Precinct 4, Level 5, DIFC, Dubai, UAE', contact: '+971 4 362 7000' },
      { city: 'Riyadh (Enterprise Hub)', address: 'King Abdullah Financial District, Riyadh 13519, Saudi Arabia', contact: '+966 11 800 2300' }
    ]
  }
];

export default function ScaleMetrics({ onOpenModal }) {
  const [selectedRegion, setSelectedRegion] = useState(0);

  return (
    <section id="scale" className="section-padding" style={{ backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="tcs-section-tag">
            <span>Global Scale & Standards</span>
          </div>
          <h2 className="tcs-section-title">
            Numbers That Define UNAI
          </h2>
          <p className="tcs-section-desc">
            A trusted transformation partner delivering deterministic, sovereign AI ecosystems to the world's most critical enterprises and sovereign institutions.
          </p>
        </div>

        {/* Big Scale Statistics Banner (TCS Style) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem',
          padding: '3rem 2.5rem',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xs)',
          marginBottom: '4.5rem'
        }}>
          
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.75rem', fontWeight: 800, color: 'var(--tcs-navy-950)', lineHeight: 1 }}>
              18,500+
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--tcs-navy-900)', marginTop: '0.65rem' }}>
              Specialized Practitioners
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Frontier researchers, systems architects & domain consultants
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.75rem', fontWeight: 800, color: 'var(--tcs-navy-950)', lineHeight: 1 }}>
              42
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--tcs-navy-900)', marginTop: '0.65rem' }}>
              Countries with Delivery Hubs
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Strict on-shore data sovereignty & local regulatory compliance
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.75rem', fontWeight: 800, color: 'var(--tcs-navy-950)', lineHeight: 1 }}>
              $380M+
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--tcs-navy-900)', marginTop: '0.65rem' }}>
              Cumulative Value Realized
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Validated via direct balance-sheet cash savings & throughput
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '2.75rem', fontWeight: 800, color: 'var(--tcs-navy-950)', lineHeight: 1 }}>
              100%
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--tcs-navy-900)', marginTop: '0.65rem' }}>
              Audit & Governance Pass Rate
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Zero unverified algorithmic hallucinations in production
            </div>
          </div>

        </div>

        {/* Global Delivery Presence Section */}
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginBottom: '2rem' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--tcs-navy-800)', letterSpacing: '0.08em' }}>
                Worldwide Footprint
              </div>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginTop: '0.25rem' }}>
                Global Sovereign Delivery Network
              </h3>
            </div>

            {/* Region Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {globalRegions.map((reg, idx) => {
                const isSelected = idx === selectedRegion;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedRegion(idx)}
                    style={{
                      padding: '0.55rem 1.15rem',
                      backgroundColor: isSelected ? 'var(--tcs-navy-900)' : '#ffffff',
                      color: isSelected ? '#ffffff' : 'var(--tcs-navy-900)',
                      border: '1px solid',
                      borderColor: isSelected ? 'var(--tcs-navy-900)' : 'var(--border-card)',
                      borderRadius: 'var(--radius-xs)',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}
                  >
                    {reg.region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region Hubs Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {globalRegions[selectedRegion].hubs.map((hub, i) => (
              <div key={i} className="tcs-card" style={{ padding: '2rem' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--tcs-navy-950)', marginBottom: '0.75rem' }}>
                  {hub.city}
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                  {hub.address}
                </p>
                <div style={{
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--tcs-navy-800)', fontWeight: 600 }}>
                    {hub.contact}
                  </span>
                  <button
                    onClick={() => onOpenModal(`Regional Inquiry: ${hub.city}`)}
                    className="tcs-btn-link"
                  >
                    Connect Hub →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
