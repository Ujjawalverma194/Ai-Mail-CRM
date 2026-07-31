import React, { useState } from 'react';
import { Search, Filter, ShieldCheck, Scale, UserCheck, Accessibility, Lock, Building, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ComplianceExplorerPanel({ profiles, activeProfile, setActiveProfile }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSection, setExpandedSection] = useState('profiles');

  const filteredProfiles = profiles ? profiles.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      <div style={{ marginBottom: '8px' }}>
        <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck size={20} style={{ color: 'var(--primary-color)' }} />
          Compliance Explorer
        </h2>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            type="text"
            placeholder="Search policies & profiles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px 8px 36px',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              background: 'var(--surface-color)',
              color: 'var(--text-primary)',
              fontSize: '0.875rem'
            }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
        <button style={{ flex: 1, padding: '6px', background: 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>
          Run Scan
        </button>
        <button style={{ flex: 1, padding: '6px', background: 'var(--surface-color)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <Filter size={14} /> Filter
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {/* Saved Profiles Section */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('profiles')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <FileText size={16} style={{ color: 'var(--text-secondary)' }} />
              Saved Profiles
            </div>
            {expandedSection === 'profiles' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'profiles' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {filteredProfiles.length > 0 ? filteredProfiles.map(profile => (
                    <div 
                      key={profile.id}
                      onClick={() => setActiveProfile(profile)}
                      style={{
                        padding: '10px',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        background: activeProfile?.id === profile.id ? 'var(--primary-light)' : 'transparent',
                        border: `1px solid ${activeProfile?.id === profile.id ? 'var(--primary-color)' : 'transparent'}`,
                        transition: 'all 0.2s',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: activeProfile?.id === profile.id ? 'var(--primary-color)' : 'var(--text-primary)' }}>
                          {profile.name}
                        </span>
                        <span style={{ 
                          fontSize: '0.65rem', 
                          padding: '2px 6px', 
                          borderRadius: '10px',
                          background: profile.status === 'Warning' ? 'var(--warning-light)' : 'var(--success-light)',
                          color: profile.status === 'Warning' ? 'var(--warning-color)' : 'var(--success-color)',
                          fontWeight: 600
                        }}>
                          {profile.score}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        <span>{profile.region}</span>
                        <span>•</span>
                        <span style={{ textTransform: 'capitalize' }}>{profile.type}</span>
                      </div>
                    </div>
                  )) : (
                    <div style={{ padding: '12px', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>No profiles found</div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Regulatory Frameworks */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('regulations')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Scale size={16} style={{ color: 'var(--text-secondary)' }} />
              Regional Regulations
            </div>
            {expandedSection === 'regulations' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'regulations' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {['GDPR (Europe)', 'CCPA (California)', 'CAN-SPAM (US)', 'CASL (Canada)'].map((reg, i) => (
                    <div key={i} style={{ padding: '8px 10px', fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--success-color)' }}></div>
                      {reg}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessibility Rules */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('a11y')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Accessibility size={16} style={{ color: 'var(--text-secondary)' }} />
              Accessibility Rules
            </div>
            {expandedSection === 'a11y' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
          <AnimatePresence>
            {expandedSection === 'a11y' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {['WCAG 2.1 AA', 'Screen Reader Ready', 'Color Contrast'].map((rule, i) => (
                    <div key={i} style={{ padding: '8px 10px', fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary-color)' }}></div>
                      {rule}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Authentication Policies */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('auth')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Lock size={16} style={{ color: 'var(--text-secondary)' }} />
              Authentication
            </div>
            {expandedSection === 'auth' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
        </div>

        {/* Brand Policies */}
        <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
          <button 
            onClick={() => toggleSection('brand')}
            style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--surface-color)', border: 'none', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              <Building size={16} style={{ color: 'var(--text-secondary)' }} />
              Brand Guidelines
            </div>
            {expandedSection === 'brand' ? <ChevronUp size={16} style={{ color: 'var(--text-secondary)' }} /> : <ChevronDown size={16} style={{ color: 'var(--text-secondary)' }} />}
          </button>
        </div>

      </div>
    </div>
  );
}
