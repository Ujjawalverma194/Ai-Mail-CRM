import React, { useState } from 'react';
import { Bot, Play, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';
import PageWrapper from '../../../../layouts/DashboardLayout/PageWrapper';
import Button from '../../../../components/ui/Button';
import './SpamAnalyzer.css';

export default function SpamAnalyzer() {
  const [content, setContent] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = () => {
    if (!content.trim()) return;
    setAnalyzing(true);
    // Mock API delay
    setTimeout(() => {
      setResults({
        score: 85,
        deliverability: 'Good',
        issues: [
          { type: 'warning', text: 'Excessive use of exclamation marks detected.' },
          { type: 'danger', text: 'Spam trigger phrase found: "Free Money"' },
          { type: 'success', text: 'Good text-to-image ratio.' },
          { type: 'success', text: 'No broken links detected.' }
        ]
      });
      setAnalyzing(false);
    }, 1500);
  };

  return (
    <PageWrapper
      title="Spam Analyzer"
      subtitle="AI-powered analysis to improve your email deliverability and avoid spam folders."
    >
      <div className="spam-analyzer-grid">
        <div className="spam-analyzer-card">
          <div className="spam-card-header">
            <h3>Email Content</h3>
            <Button 
              variant="primary" 
              onClick={handleAnalyze} 
              loading={analyzing}
              disabled={!content.trim()}
              iconLeft={<Play size={16} />}
            >
              Analyze Content
            </Button>
          </div>
          <div className="spam-card-body">
            <textarea 
              className="spam-content-input" 
              placeholder="Paste your email HTML or plain text here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>

        <div className="spam-analyzer-card">
          <div className="spam-card-header">
            <h3>Analysis Results</h3>
          </div>
          <div className="spam-card-body results-body">
            {!results && !analyzing && (
              <div className="spam-empty-state">
                <Bot size={48} className="text-muted" style={{ marginBottom: 'var(--space-16)', opacity: 0.5 }} />
                <p>Paste your content and click Analyze to see your deliverability score.</p>
              </div>
            )}
            
            {analyzing && (
              <div className="spam-loading-state">
                <div className="spinner"></div>
                <p>Analyzing content and checking against spam filters...</p>
              </div>
            )}

            {results && !analyzing && (
              <div className="spam-results-container anim-fade-in">
                <div className="score-ring-container">
                  <div className={"score-ring " + (results.score > 80 ? "score-good" : "score-bad")}>
                    <span className="score-value">{results.score}</span>
                    <span className="score-label">/ 100</span>
                  </div>
                  <h4 style={{ marginTop: 'var(--space-16)' }}>Deliverability: {results.deliverability}</h4>
                </div>

                <div className="spam-issues-list">
                  <h4 style={{ marginBottom: 'var(--space-12)' }}>Detected Issues</h4>
                  {results.issues.map((issue, idx) => (
                    <div key={idx} className={`spam-issue-item issue-${issue.type}`}>
                      {issue.type === 'danger' && <ShieldAlert size={18} />}
                      {issue.type === 'warning' && <AlertTriangle size={18} />}
                      {issue.type === 'success' && <CheckCircle size={18} />}
                      <span>{issue.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
