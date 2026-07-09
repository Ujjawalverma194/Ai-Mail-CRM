import React from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Sparkles, User, Copy, RefreshCw, Edit3 } from 'lucide-react';
import { toast } from 'react-toastify';
import './ChatMessage.css';

export default function ChatMessage({ message, isLast }) {
  const isAi = message.role === 'ai';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    toast.success('Copied to clipboard');
  };

  return (
    <motion.div 
      className={"chat-message-row " + (isAi ? "row-ai" : "row-user")}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="chat-avatar">
        {isAi ? (
          <div className="avatar-ai"><Sparkles size={16} /></div>
        ) : (
          <div className="avatar-user"><User size={16} /></div>
        )}
      </div>
      
      <div className="chat-content-container">
        {isAi && <span className="chat-name">Antigravity AI</span>}
        {!isAi && <span className="chat-name">You</span>}
        
        <div className={"chat-bubble " + (isAi ? "bubble-ai" : "bubble-user")}>
          {isAi ? (
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              className="markdown-body"
            >
              {message.content}
            </ReactMarkdown>
          ) : (
            <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{message.content}</p>
          )}
        </div>

        {/* Message Actions */}
        <div className="chat-actions">
          {isAi ? (
            <>
              <button className="chat-action-btn" onClick={handleCopy} title="Copy">
                <Copy size={14} />
              </button>
              {isLast && (
                <button className="chat-action-btn" title="Regenerate">
                  <RefreshCw size={14} />
                </button>
              )}
            </>
          ) : (
            <button className="chat-action-btn" title="Edit Prompt">
              <Edit3 size={14} />
            </button>
          )}
        </div>

      </div>
    </motion.div>
  );
}
