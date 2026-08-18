import React, { useState } from 'react';

const articles = [
  {
    category: 'AI & Technology',
    title: 'How Generative AI is Transforming Indian Enterprises in 2026',
    excerpt: 'An in-depth analysis of private LLMs, automated agentic pipelines, and enterprise automation adoption across Indian manufacturing and fintech.',
    readTime: '6 min read',
    date: 'March 2026'
  },
  {
    category: 'Business Strategy',
    title: '5 Growth Frameworks Every Startup Should Implement in Year 1',
    excerpt: 'From Unit Economics to Go-to-Market moats: foundational frameworks that help early-stage ventures survive and scale sustainably.',
    readTime: '5 min read',
    date: 'March 2026'
  },
  {
    category: 'Digital Marketing',
    title: 'SEO Strategies That Actually Work for B2B SaaS in 2026',
    excerpt: 'Why programmatic SEO and AI-driven content clusters outperform traditional keyword bidding in customer acquisition cost (CAC).',
    readTime: '7 min read',
    date: 'February 2026'
  },
  {
    category: 'Career & Training',
    title: 'How to Crack FAANG Interviews: A Complete 2026 Roadmap',
    excerpt: 'A structured roadmap covering DSA patterns, system design fundamentals, and STAR-method behavioral interview mastery.',
    readTime: '8 min read',
    date: 'February 2026'
  },
  {
    category: 'Consulting Insights',
    title: 'What MNC Consultants Know That Most Businesses Don’t',
    excerpt: 'The internal playbooks, operational auditing matrices, and capital allocation frameworks used by top-tier global consulting firms.',
    readTime: '6 min read',
    date: 'January 2026'
  }
];

export default function BlogSection({ onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI & Technology', 'Business Strategy', 'Digital Marketing', 'Career & Training', 'Consulting Insights'];

  const filteredArticles = activeCategory === 'All'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  return (
    <section id="blog" className="section-padding" style={{ backgroundColor: 'var(--bg-white)', borderBottom: '1px solid var(--border-light)' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ maxWidth: '800px', marginBottom: '3rem' }}>
          <div className="unai-tag">
            <span>Insights & Blog</span>
          </div>
          <h2 className="unai-section-title">
            Perspectives on Technology, Strategy & Growth
          </h2>
          <p className="unai-section-desc">
            Thought leadership, actionable growth frameworks, and engineering insights curated by UNAI Consultancy experts.
          </p>
        </div>

        {/* Category Filter */}
        <div 
          className="blog-category-filters"
          style={{
            display: 'flex',
            gap: '0.65rem',
            flexWrap: 'wrap',
            marginBottom: '3rem'
          }}
        >
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.65rem 1.25rem',
                  backgroundColor: isSelected ? 'var(--primary-navy)' : '#ffffff',
                  color: isSelected ? '#ffffff' : 'var(--primary-navy)',
                  border: '1px solid',
                  borderColor: isSelected ? 'var(--primary-navy)' : 'var(--border-medium)',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  transition: 'all var(--transition-fast)'
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <style>{`
          @media (max-width: 600px) {
            .blog-category-filters {
              justify-content: center !important;
            }
          }
        `}</style>

        {/* Articles Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
          marginBottom: '3.5rem'
        }}>
          {filteredArticles.map((art, idx) => (
            <div key={idx} className="unai-card animate-in" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '2.25rem' }}>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--secondary-indigo)',
                    textTransform: 'uppercase'
                  }}>
                    {art.category}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-gray)' }}>
                    {art.readTime}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary-navy)', lineHeight: 1.3, marginBottom: '0.85rem' }}>
                  {art.title}
                </h3>

                <p style={{ fontSize: '0.925rem', color: 'var(--text-body)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {art.excerpt}
                </p>
              </div>

              <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>
                  Published {art.date}
                </span>
                <button
                  onClick={() => onOpenBooking(`Article Inquiry: ${art.title}`)}
                  className="btn-unai-link"
                >
                  Read Article →
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
