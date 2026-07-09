import React, { useEffect, useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, AreaChart, Area, 
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { reportService } from '../../services/reportService';
import Card from '../../../../components/ui/Card';

export default function ReportPreview({ config }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const res = await reportService.getPreviewData(config.type);
      setData(res);
      setLoading(false);
    };
    fetch();
  }, [config.type, config.dataSource, config.dateRange]);

  const renderChart = () => {
    if (loading) return <div className="skeleton" style={{ width: '100%', height: '100%', borderRadius: '8px' }} />;

    switch (config.type) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Line type="monotone" dataKey="metricA" name="Metric A" stroke="var(--color-primary)" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="metricB" name="Metric B" stroke="var(--color-secondary)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="metricA" name="Metric A" fill="var(--color-primary)" radius={[4,4,0,0]} />
              <Bar dataKey="metricB" name="Metric B" fill="var(--color-secondary)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'area':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-divider)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Area type="monotone" dataKey="metricA" name="Metric A" stroke="var(--color-primary)" fillOpacity={0.2} fill="var(--color-primary)" strokeWidth={2} />
              <Area type="monotone" dataKey="metricB" name="Metric B" stroke="var(--color-secondary)" fillOpacity={0.2} fill="var(--color-secondary)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        );
      case 'pie':
      case 'donut':
        return (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={config.type === 'donut' ? 80 : 0}
                outerRadius={120}
                paddingAngle={config.type === 'donut' ? 2 : 0}
                dataKey="value"
              >
                {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );
      case 'table':
        return (
          <div style={{ width: '100%', height: '100%', overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--bg-main)', borderBottom: '1px solid var(--border-divider)' }}>
                  <th style={{ padding: '12px', fontSize: '0.875rem', fontWeight: 600 }}>Dimension</th>
                  <th style={{ padding: '12px', fontSize: '0.875rem', fontWeight: 600 }}>Metric A</th>
                  <th style={{ padding: '12px', fontSize: '0.875rem', fontWeight: 600 }}>Metric B</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid var(--border-divider)' }}>
                    <td style={{ padding: '16px 12px' }}>{row.name}</td>
                    <td style={{ padding: '16px 12px' }}>{row.metricA}</td>
                    <td style={{ padding: '16px 12px' }}>{row.metricB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return <div>Unsupported type</div>;
    }
  };

  return (
    <div style={{ flex: 1, padding: 'var(--space-24)', backgroundColor: 'var(--bg-main)', display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ marginBottom: 'var(--space-24)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.5rem' }}>Report Preview</h2>
          <p className="text-muted" style={{ margin: 0, fontSize: '0.875rem' }}>Data Source: <span style={{ textTransform: 'capitalize' }}>{config.dataSource}</span> | Range: {config.dateRange}</p>
        </div>
      </div>

      <Card style={{ flex: 1, padding: 'var(--space-32)', display: 'flex', flexDirection: 'column' }}>
        {renderChart()}
      </Card>

    </div>
  );
}
