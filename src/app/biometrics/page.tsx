'use client';

import React, { useState } from 'react';
import { Activity, Heart, Weight, TrendingUp, TrendingDown, Plus } from 'lucide-react';

const INITIAL_DATA = [
  { date: 'Apr 21', weight: 72.4, heartRate: 68, bmi: 23.1 },
  { date: 'Apr 20', weight: 72.6, heartRate: 71, bmi: 23.2 },
  { date: 'Apr 19', weight: 72.8, heartRate: 65, bmi: 23.3 },
  { date: 'Apr 18', weight: 73.0, heartRate: 70, bmi: 23.4 },
  { date: 'Apr 17', weight: 73.1, heartRate: 74, bmi: 23.4 },
  { date: 'Apr 16', weight: 73.3, heartRate: 69, bmi: 23.5 },
  { date: 'Apr 15', weight: 73.5, heartRate: 72, bmi: 23.5 },
];

function StatCard({ icon: Icon, label, value, unit, trend, trendValue }: {
  icon: React.ElementType; label: string; value: string; unit: string; trend: 'up' | 'down'; trendValue: string;
}) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
        <Icon size={18} color="var(--color-secondary)" />
      </div>
      <div>
        <span style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)' }}>{value}</span>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginLeft: '0.3rem' }}>{unit}</span>
      </div>
      <div style={{ display: 'flex', alignItemss: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
        {trend === 'down' ? <TrendingDown size={14} color="#22c55e" /> : <TrendingUp size={14} color="#ef4444" />}
        <span style={{ color: trend === 'down' ? '#22c55e' : '#ef4444', fontWeight: 600 }}>{trendValue}</span>
        <span style={{ color: 'var(--text-muted)' }}>vs last week</span>
      </div>
    </div>
  );
}

function MiniChart({ data, dataKey, color }: { data: typeof INITIAL_DATA; dataKey: 'weight' | 'heartRate'; color: string }) {
  const values = data.map(d => d[dataKey]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const h = 80;
  const w = 280;
  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 10);
    return `${x},${y}`;
  }).join(' ');

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      <polyline fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
      {values.map((v, i) => {
        const x = (i / (values.length - 1)) * w;
        const y = h - ((v - min) / range) * (h - 10);
        return <circle key={i} cx={x} cy={y} r="3.5" fill="white" stroke={color} strokeWidth="2" />;
      })}
    </svg>
  );
}

export default function BiometricsPage() {
  const [data] = useState(INITIAL_DATA);
  const [showForm, setShowForm] = useState(false);
  const [weight, setWeight] = useState('');
  const [hr, setHr] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setShowForm(false);
    setWeight('');
    setHr('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>BIOMETRICS</p>
          <h1>Body Metrics</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Track your weight, heart rate, and body composition over time.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.7rem 1.2rem', borderRadius: 'var(--radius-xl)', backgroundColor: 'var(--color-primary)', color: 'white', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
          <Plus size={16} /> Log Reading
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Weight (kg)</label>
            <input value={weight} onChange={e => setWeight(e.target.value)} type="number" step="0.1" required placeholder="e.g. 72.0" style={{ width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>Heart Rate (bpm)</label>
            <input value={hr} onChange={e => setHr(e.target.value)} type="number" required placeholder="e.g. 68" style={{ width: '100%', padding: '0.7rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }} />
          </div>
          <button type="submit" style={{ padding: '0.7rem 1.5rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-primary)', color: 'white', border: 'none', fontWeight: 600, cursor: 'pointer' }}>Save</button>
        </form>
      )}

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <StatCard icon={Weight} label="Current Weight" value="72.4" unit="kg" trend="down" trendValue="-1.1 kg" />
        <StatCard icon={Heart} label="Resting Heart Rate" value="68" unit="bpm" trend="down" trendValue="-4 bpm" />
        <StatCard icon={Activity} label="BMI" value="23.1" unit="" trend="down" trendValue="-0.4" />
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Weight Trend (7 Days)</h3>
          <MiniChart data={data} dataKey="weight" color="var(--color-primary)" />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.8rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {data.map(d => <span key={d.date}>{d.date.split(' ')[1]}</span>).reverse()}
          </div>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Heart Rate Trend (7 Days)</h3>
          <MiniChart data={data} dataKey="heartRate" color="#ef4444" />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.8rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {data.map(d => <span key={d.date}>{d.date.split(' ')[1]}</span>).reverse()}
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Recent Readings</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-light)' }}>
              <th style={{ textAlign: 'left', padding: '0.8rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Date</th>
              <th style={{ textAlign: 'right', padding: '0.8rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Weight</th>
              <th style={{ textAlign: 'right', padding: '0.8rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Heart Rate</th>
              <th style={{ textAlign: 'right', padding: '0.8rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>BMI</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={row.date} style={{ borderBottom: i < data.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                <td style={{ padding: '0.9rem 0', fontWeight: 500 }}>{row.date}</td>
                <td style={{ padding: '0.9rem 0', textAlign: 'right', color: 'var(--text-secondary)' }}>{row.weight} kg</td>
                <td style={{ padding: '0.9rem 0', textAlign: 'right', color: 'var(--text-secondary)' }}>{row.heartRate} bpm</td>
                <td style={{ padding: '0.9rem 0', textAlign: 'right', color: 'var(--text-secondary)' }}>{row.bmi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
