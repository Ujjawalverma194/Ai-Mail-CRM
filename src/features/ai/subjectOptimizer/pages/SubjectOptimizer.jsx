import React, { useState } from 'react';
import { Sparkles, ArrowRight, Copy, Check } from 'lucide-react';
import { toast } from 'react-toastify';
import PageWrapper from '../../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../../components/ui/Button';
import Input from '../../../../components/ui/Input';
import './SubjectOptimizer.css';

export default function SubjectOptimizer() {
  const [subject, setSubject] = useState('');
  const [optimizing, setOptimizing] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleOptimize = (e) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setOptimizing(true);
    setSuggestions([]);
    
    // Mock API delay
    setTimeout(() => {
      setSuggestions([
        { text: `🚀 ${subject} - Don't miss out!`, score: 92, type: 'Urgency' },
        { text: `Quick question about ${subject.toLowerCase()}`, score: 88, type: 'Curiosity' },
        { text: `Exclusive: ${subject} inside`, score: 85, type: 'Exclusive' },
        { text: `Here's what you need to know about ${subject.toLowerCase()}`, score: 82, type: 'Informative' }
      ]);
      setOptimizing(false);
    }, 1500);
  };

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    toast.success('Subject line copied!');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <PageWrapper
      title="Subject Optimizer"
      subtitle="Generate high-converting subject lines using AI."
    >
      <div className="optimizer-container">
        <form className="optimizer-form" onSubmit={handleOptimize}>
          <h3 style={{ margin: '0 0 var(--space-16) 0', color: 'var(--text-primary)' }}>What is your email about?</h3>
          <div className="optimizer-input-row">
            <div style={{ flex: 1 }}>
              <Input 
                placeholder="e.g. 50% off summer sale starts today"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>
            <Button 
              type="submit" 
              variant="primary" 
              loading={optimizing}
              disabled={!subject.trim()}
              iconLeft={<Sparkles size={16} />}
            >
              Optimize
            </Button>
          </div>
        </form>

        {optimizing && (
          <div className="optimizer-loading">
            <div className="spinner"></div>
            <p>Brainstorming the best subject lines...</p>
          </div>
        )}

        {suggestions.length > 0 && !optimizing && (
          <div className="suggestions-list anim-fade-in">
            <h3 style={{ margin: '0 0 var(--space-16) 0', color: 'var(--text-primary)' }}>AI Suggestions</h3>
            {suggestions.map((sug, idx) => (
              <div key={idx} className="suggestion-card">
                <div className="suggestion-content">
                  <span className="suggestion-badge">{sug.type}</span>
                  <p className="suggestion-text">{sug.text}</p>
                </div>
                <div className="suggestion-actions">
                  <div className="suggestion-score">
                    <span className="score-num">{sug.score}</span>
                    <span className="score-desc">Predicted Open Rate</span>
                  </div>
                  <button 
                    className="copy-btn" 
                    onClick={() => handleCopy(sug.text, idx)}
                    title="Copy to clipboard"
                  >
                    {copiedIndex === idx ? <Check size={18} className="text-success" /> : <Copy size={18} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
