import React, { useState } from 'react';

const faqList = [
  {
    q: 'What services does UNAI Consultancy provide?',
    a: 'We provide 10 end-to-end consulting practices: Software Development, IT Consulting, Business Strategy, Digital Marketing, Interview Training, Data Analytics, HR & Recruitment, Financial/Risk Consulting, Operations, and AI & Innovation Consulting.'
  },
  {
    q: 'How does the consultation booking work?',
    a: 'You can book a 30-minute free discovery call directly through our site. Our consultants review your goals and provide an actionable strategy roadmap.'
  },
  {
    q: 'Where is UNAI Consultancy located?',
    a: 'Our headquarters is located in Chennai, Tamil Nadu, India, serving clients across India and globally as a division of UNAI TECH.'
  }
];

export default function FloatingWidgets({ onOpenBooking }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am the UNAI AI Assistant. How can we accelerate your business or career goals today?' }
  ]);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = { sender: 'user', text: inputText };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    setTimeout(() => {
      let botReply = "Thank you for reaching out! A UNAI consultant can dive deeper into your requirements. Would you like to schedule a free 30-minute discovery session?";
      const lower = userMsg.text.toLowerCase();
      if (lower.includes('service') || lower.includes('software') || lower.includes('ai') || lower.includes('app')) {
        botReply = "We specialize in custom web/mobile apps, AI agent integration, and IT digital transformation. Let's schedule a scoping call!";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('budget')) {
        botReply = "Our pricing is tailored by project scope. We offer flexible models for early startups, SMEs, and enterprises.";
      } else if (lower.includes('job') || lower.includes('career') || lower.includes('hiring')) {
        botReply = "We have open positions in Development, AI/ML, Marketing, and Sales. Check our Careers section or apply directly!";
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
    }, 600);
  };

  return (
    <>
      {/* Floating WhatsApp Button (Section 13.4) */}
      <a
        href="https://wa.me/919876543210?text=Hi%2C%20I%20found%20UNAI%20Consultancy%20Services%20online%20and%20I%27d%20like%20to%20know%20more."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with UNAI on WhatsApp"
        style={{
          position: 'fixed',
          bottom: '24px',
          left: '24px',
          zIndex: 150,
          backgroundColor: '#25D366',
          color: '#ffffff',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(37, 211, 102, 0.4)',
          textDecoration: 'none',
          transition: 'all var(--transition-fast)'
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.458l-.004-.001-.001-.001a10.97 10.97 0 0 1-5.59-1.523l-.401-.238-4.156 1.09 1.109-4.051-.261-.416A10.957 10.957 0 0 1 1.08 10.902C1.08 4.891 5.97 0 12.001 0c2.918 0 5.66 1.137 7.723 3.2 2.063 2.064 3.2 4.806 3.2 7.724 0 6.012-4.89 10.916-10.873 10.916m0-20.083A9.13 9.13 0 0 0 2.836 10.902c0 2.083.7 4.103 2.025 5.753l.316.395-.658 2.404 2.46-.645.383.227a9.123 9.123 0 0 0 4.679 1.282c5.034 0 9.13-4.095 9.13-9.13 0-2.44-.95-4.734-2.677-6.46A9.1 9.1 0 0 0 12.051 1.757z"/>
        </svg>
      </a>

      {/* Floating AI Chatbot Assistant (Section 13.1) */}
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 150 }}>
        
        {/* Chat Toggle Button */}
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            aria-label="Open AI Assistant"
            style={{
              backgroundColor: 'var(--primary-navy)',
              color: '#ffffff',
              padding: '0.85rem 1.4rem',
              borderRadius: 'var(--radius-full)',
              border: '1.5px solid var(--secondary-indigo)',
              boxShadow: 'var(--shadow-lift)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.9rem',
              fontWeight: 700
            }}
          >
            <span>UNAI AI Assistant</span>
          </button>
        ) : (
          /* Chat Window */
          <div style={{
            width: '360px',
            height: '480px',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-lift)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }} className="animate-in">
            
            {/* Header */}
            <div style={{
              padding: '1rem 1.25rem',
              backgroundColor: 'var(--primary-navy)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>UNAI AI Assistant</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>Online · Instant Service Qualification</div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                style={{ background: 'none', border: 'none', color: '#ffffff', fontSize: '1.1rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Message Area */}
            <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                    backgroundColor: m.sender === 'user' ? 'var(--secondary-indigo)' : 'var(--bg-offwhite)',
                    color: m.sender === 'user' ? '#ffffff' : 'var(--text-rich-dark)',
                    padding: '0.75rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    maxWidth: '85%',
                    fontSize: '0.875rem',
                    lineHeight: 1.45,
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  {m.text}
                </div>
              ))}

              {/* Quick Actions in Chat */}
              <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <button
                  onClick={() => onOpenBooking('Chat Discovery Call')}
                  style={{
                    padding: '0.45rem 0.75rem',
                    backgroundColor: 'rgba(79, 70, 229, 0.08)',
                    border: '1px solid var(--secondary-indigo)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.775rem',
                    color: 'var(--secondary-indigo)',
                    cursor: 'pointer',
                    fontWeight: 700,
                    textAlign: 'left'
                  }}
                >
                  📅 Book Free 30-Min Discovery Call
                </button>
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} style={{ padding: '0.75rem', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                placeholder="Ask a question..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                style={{
                  flex: 1,
                  padding: '0.55rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-medium)',
                  fontSize: '0.85rem',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: 'var(--primary-navy)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.55rem 0.85rem',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                Send
              </button>
            </form>

          </div>
        )}

      </div>
    </>
  );
}
