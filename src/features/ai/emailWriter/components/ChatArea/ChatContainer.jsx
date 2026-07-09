import React, { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import ThinkingIndicator from './ThinkingIndicator';

export default function ChatContainer({ messages, loading }) {
  const scrollRef = useRef(null);

  // Auto-scroll to bottom on new message or when streaming
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  return (
    <div 
      ref={scrollRef}
      style={{ 
        flex: 1, 
        overflowY: 'auto', 
        backgroundColor: 'var(--bg-main)',
        paddingBottom: 'var(--space-24)'
      }}
    >
      {messages.length === 0 ? (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 80, height: 80, backgroundColor: 'rgba(37,99,235,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-20)' }}>
            <span style={{ fontSize: '2rem' }}>✨</span>
          </div>
          <h2 style={{ fontWeight: 700, color: 'var(--text-primary)', opacity: 1, lineHeight: 1.2, margin: '0 0 var(--space-8) 0' }}>
            How can I help you today?
          </h2>
          <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
            Describe the email you want to write, and I'll generate a draft for you.
          </p>
        </div>
      ) : (
        <div style={{ maxWidth: '900px', margin: '0 auto', paddingTop: 'var(--space-24)' }}>
          {messages.map((msg, index) => (
            <ChatMessage 
              key={msg.id || index} 
              message={msg} 
              isLast={index === messages.length - 1} 
            />
          ))}
          {loading && <ThinkingIndicator />}
        </div>
      )}
    </div>
  );
}
