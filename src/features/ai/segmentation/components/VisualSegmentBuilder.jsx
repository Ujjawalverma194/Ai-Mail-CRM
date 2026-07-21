import React from 'react';
import Card from '../../../../components/ui/Card';
import { Plus, X, Copy, Users, PieChart as PieChartIcon, BarChart2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

export default function VisualSegmentBuilder({ 
  conditions, 
  setConditions, 
  analysis 
}) {
  
  const addCondition = () => {
    setConditions([...conditions, { id: Date.now().toString(), field: 'Industry', operator: 'equals', value: 'Technology', logic: 'AND' }]);
  };

  const removeCondition = (id) => {
    setConditions(conditions.filter(c => c.id !== id));
  };

  const duplicateCondition = (condition) => {
    setConditions([...conditions, { ...condition, id: Date.now().toString() }]);
  };

  const updateCondition = (id, key, value) => {
    setConditions(conditions.map(c => c.id === id ? { ...c, [key]: value } : c));
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div style={{ flex: 2, padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)', overflowY: 'auto', overflowX: 'hidden', minWidth: 0, backgroundColor: 'var(--bg-main)' }}>
      
      {/* Rule Builder */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>Segment Rules</h2>
          <button 
            onClick={addCondition}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', backgroundColor: 'var(--color-primary)', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '0.8125rem', fontWeight: 600, cursor: 'pointer' }}
          >
            <Plus size={16} /> Add Condition
          </button>
        </div>

        {conditions.length === 0 ? (
          <Card style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Users size={32} style={{ opacity: 0.5, marginBottom: '8px' }} />
            <p style={{ margin: 0 }}>Start building your audience by adding conditions.</p>
          </Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <AnimatePresence>
              {conditions.map((cond, index) => (
                <motion.div 
                  key={cond.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  layout
                >
                  {index > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '-4px 0 8px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '2px 8px', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-divider)', borderRadius: '12px', color: 'var(--text-secondary)' }}>
                        {cond.logic}
                      </span>
                    </div>
                  )}
                  <Card style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <select 
                      value={cond.field}
                      onChange={(e) => updateCondition(cond.id, 'field', e.target.value)}
                      style={{ padding: '6px 8px', borderRadius: '4px', border: '1px solid var(--border-divider)', background: 'var(--bg-surface)', fontSize: '0.875rem' }}
                    >
                      <option value="Industry">Industry</option>
                      <option value="Location">Location</option>
                      <option value="Lead Score">Lead Score</option>
                      <option value="Engagement">Engagement</option>
                      <option value="Purchases">Purchases</option>
                      <option value="Last Login">Last Login</option>
                      <option value="Email Opens">Email Opens</option>
                    </select>

                    <select 
                      value={cond.operator}
                      onChange={(e) => updateCondition(cond.id, 'operator', e.target.value)}
                      style={{ padding: '6px 8px', borderRadius: '4px', border: '1px solid var(--border-divider)', background: 'var(--bg-surface)', fontSize: '0.875rem' }}
                    >
                      <option value="equals">is</option>
                      <option value="not_equals">is not</option>
                      <option value="greater_than">greater than</option>
                      <option value="less_than">less than</option>
                      <option value="contains">contains</option>
                      <option value="older_than">older than</option>
                    </select>

                    <input 
                      type="text"
                      value={cond.value}
                      onChange={(e) => updateCondition(cond.id, 'value', e.target.value)}
                      style={{ flex: 1, padding: '6px 12px', borderRadius: '4px', border: '1px solid var(--border-divider)', background: 'var(--bg-surface)', fontSize: '0.875rem' }}
                    />

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button onClick={() => duplicateCondition(cond)} style={{ padding: '6px', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} title="Duplicate"><Copy size={16} /></button>
                      <button onClick={() => removeCondition(cond.id)} style={{ padding: '6px', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} title="Remove"><X size={16} /></button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Visual Analytics */}
      {analysis && analysis.charts && (
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Card style={{ flex: '1 1 250px', padding: '16px', minWidth: 0 }}>
            <h3 style={{ fontSize: '0.9375rem', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '6px' }}><PieChartIcon size={16}/> Industry Dist.</h3>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={analysis.charts.industry} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {analysis.charts.industry.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
          
          <Card style={{ flex: '1 1 250px', padding: '16px', minWidth: 0 }}>
            <h3 style={{ fontSize: '0.9375rem', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '6px' }}><BarChart2 size={16}/> Lead Score Dist.</h3>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analysis.charts.scores}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
                  <XAxis dataKey="name" tick={{fontSize: 10}} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{fill: 'var(--bg-main)'}} />
                  <Bar dataKey="count" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {/* Live Audience Preview */}
      {analysis && analysis.audience && (
        <div>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '1.25rem', margin: 0, fontWeight: 700, color: 'var(--text-primary)' }}>Live Audience Preview</h2>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Showing sample of {analysis.audience.length}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {analysis.audience.map(contact => (
              <Card key={contact.id} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 600, fontSize: '0.875rem' }}>
                    {contact.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>{contact.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{contact.company} • {contact.industry} • {contact.location}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Lead Score</div>
                    <div style={{ fontWeight: 600, color: contact.score > 80 ? 'var(--color-success)' : 'var(--text-primary)' }}>{contact.score}</div>
                  </div>
                  <span style={{ padding: '4px 8px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 600, backgroundColor: contact.status === 'Active' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)', color: contact.status === 'Active' ? 'var(--color-success)' : 'var(--color-danger)' }}>
                    {contact.status}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
