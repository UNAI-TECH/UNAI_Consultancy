import React from 'react';

const openPositions = [
  {
    title: 'Business Development Executive',
    location: 'Chennai',
    type: 'Full-time',
    department: 'Sales & Growth',
    desc: 'Lead enterprise client outreach, partnership negotiations, and solution pitching.'
  },
  {
    title: 'Full Stack Developer (React + Node.js)',
    location: 'Remote',
    type: 'Full-time',
    department: 'Engineering',
    desc: 'Build scalable web applications, SaaS dashboards, and API microservices.'
  },
  {
    title: 'Digital Marketing Specialist',
    location: 'Chennai',
    type: 'Full-time',
    department: 'Marketing',
    desc: 'Execute SEO, paid acquisition campaigns, and performance marketing for clients.'
  },
  {
    title: 'AI/ML Engineer',
    location: 'Remote',
    type: 'Full-time',
    department: 'AI & Innovation',
    desc: 'Develop LLM integrations, fine-tuning pipelines, and intelligent automation agents.'
  },
  {
    title: 'HR Consultant',
    location: 'Chennai',
    type: 'Part-time / Freelance',
    department: 'Human Resources',
    desc: 'Design recruitment frameworks, organizational policies, and talent acquisition strategies.'
  },
  {
    title: 'Content Writer (Tech & Business)',
    location: 'Remote',
    type: 'Freelance',
    department: 'Content & Research',
    desc: 'Author high-impact whitepapers, technical articles, and corporate case studies.'
  }
];

const perks = [
  'Flexible and remote-friendly work culture',
  'Direct mentorship from industry experts',
  'Work on real client projects from Day 1',
  'Competitive compensation + performance bonuses',
  'Fast-track career growth in a high-growth startup'
];

export default function CareersSection({ onApplyJob }) {
  return (
    <section id="careers" className="section-padding" style={{ backgroundColor: 'var(--bg-offwhite)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3.5rem' }}>
          <div className="unai-tag">
            <span>Join Our Team</span>
          </div>
          <h2 className="unai-section-title">
            Join Our Team — Build the Future of Consulting with Us
          </h2>
          <p className="unai-section-desc">
            We are always looking for passionate, talented individuals who want to make an impact. Whether you are a fresh graduate or a seasoned professional, there is a place for you at UNAI Consultancy Services.
          </p>
        </div>

        {/* Why Work With Us Strip */}
        <div style={{
          padding: '2.5rem',
          backgroundColor: '#ffffff',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          marginBottom: '4rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '1.25rem' }}>
            Why Work With Us
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {perks.map((p, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 800, fontSize: '1.1rem' }}>★</span>
                <span style={{ fontSize: '0.925rem', color: 'var(--text-rich-dark)', fontWeight: 500, lineHeight: 1.5 }}>
                  {p}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Open Positions Grid */}
        <div>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '2rem' }}>
            Current Openings
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {openPositions.map((job, idx) => (
              <div key={idx} className="unai-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2rem' }}>
                
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--secondary-indigo)',
                      backgroundColor: 'rgba(79, 70, 229, 0.08)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      {job.department}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)', fontWeight: 600 }}>
                      {job.location} · {job.type}
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '0.75rem', lineHeight: 1.3 }}>
                    {job.title}
                  </h4>

                  <p style={{ fontSize: '0.875rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {job.desc}
                  </p>
                </div>

                <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>
                    Immediate Hiring
                  </span>
                  <button
                    onClick={() => onApplyJob(job.title)}
                    className="btn-unai btn-unai-secondary"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.825rem' }}
                  >
                    Apply Now →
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
