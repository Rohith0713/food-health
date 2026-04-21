'use client';

import React, { useState } from 'react';
import { Moon, Sun, Clock, TrendingUp, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

const SLEEP_DATA = [
  { day: 'Mon', hours: 7.5, bedtime: '10:30 PM', wakeup: '6:00 AM', quality: 'Good' },
  { day: 'Tue', hours: 6.2, bedtime: '11:45 PM', wakeup: '6:00 AM', quality: 'Fair' },
  { day: 'Wed', hours: 8.0, bedtime: '10:15 PM', wakeup: '6:15 AM', quality: 'Excellent' },
  { day: 'Thu', hours: 7.0, bedtime: '10:45 PM', wakeup: '5:45 AM', quality: 'Good' },
  { day: 'Fri', hours: 5.5, bedtime: '12:30 AM', wakeup: '6:00 AM', quality: 'Poor' },
  { day: 'Sat', hours: 9.0, bedtime: '11:00 PM', wakeup: '8:00 AM', quality: 'Excellent' },
  { day: 'Sun', hours: 7.8, bedtime: '10:20 PM', wakeup: '6:10 AM', quality: 'Good' },
];

function SleepBar({ day, hours, maxH }: { day: string; hours: number; maxH: number }) {
  const h = (hours / maxH) * 140;
  const color = hours >= 7.5 ? 'var(--color-primary)' : hours >= 6 ? 'var(--color-secondary)' : '#ef4444';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{hours}h</span>
      <div style={{ width: '32px', height: '140px', backgroundColor: 'var(--border-light)', borderRadius: '6px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', bottom: 0, width: '100%', height: `${h}px`, backgroundColor: color, borderRadius: '6px', transition: 'height 0.5s ease' }} />
      </div>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{day}</span>
    </div>
  );
}

export default function SleepPage() {
  const [data] = useState(SLEEP_DATA);
  const avg = (data.reduce((s, d) => s + d.hours, 0) / data.length).toFixed(1);
  const bestDay = data.reduce((best, d) => d.hours > best.hours ? d : best, data[0]);
  const worstDay = data.reduce((worst, d) => d.hours < worst.hours ? d : worst, data[0]);

  // Sleep consistency analysis
  const bedtimes = data.map(d => {
    const [time, period] = d.bedtime.split(' ');
    const [h] = time.split(':').map(Number);
    return period === 'AM' ? h + 12 : h; // rough numeric for comparison
  });
  const bedtimeVariance = Math.max(...bedtimes) - Math.min(...bedtimes);
  const isConsistent = bedtimeVariance <= 1.5;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div>
        <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>SLEEP</p>
        <h1>Sleep Analytics</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Analyze your sleep patterns, consistency, and recovery quality.</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <Moon size={22} color="var(--color-primary)" style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{avg}</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Avg. Hours / Night</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Sun size={22} color="#f59e0b" style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{bestDay.hours}h</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Best Night ({bestDay.day})</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <AlertTriangle size={22} color="#ef4444" style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>{worstDay.hours}h</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Worst Night ({worstDay.day})</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          {isConsistent ? <CheckCircle size={22} color="#22c55e" style={{ marginBottom: '0.5rem' }} /> : <AlertTriangle size={22} color="#f59e0b" style={{ marginBottom: '0.5rem' }} />}
          <p style={{ fontSize: '1.2rem', fontWeight: 700, color: isConsistent ? '#22c55e' : '#f59e0b' }}>{isConsistent ? 'Consistent' : 'Irregular'}</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Bedtime Pattern</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Weekly Chart */}
        <div className="card">
          <h3 style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>Weekly Sleep Duration</h3>
          <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end' }}>
            {data.map(d => <SleepBar key={d.day} day={d.day} hours={d.hours} maxH={10} />)}
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem', fontSize: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--color-primary)' }} /> ≥ 7.5h</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--color-secondary)' }} /> 6–7.5h</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ef4444' }} /> &lt; 6h</div>
          </div>
        </div>

        {/* Insights */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem' }}>Smart Insights</h3>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Zap size={16} color="var(--color-primary)" />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>HRV & Recovery</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>Your heart rate variability indicates high recovery on nights with 7.5+ hours of sleep. Bedtime at 10:30 PM is ideal for maximum growth hormone release.</p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid #f59e0b' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Clock size={16} color="#f59e0b" />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Consistency Alert</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>Your Friday bedtime was 2 hours later than your average. Irregular timing reduces deep sleep phases by up to 23%.</p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)', borderLeft: '4px solid #22c55e' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <TrendingUp size={16} color="#22c55e" />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Positive Trend</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>Average sleep this week is up 0.4 hours vs last week. Keep it up — you&apos;re building a strong recovery foundation.</p>
          </div>
        </div>
      </div>

      {/* Detail Table */}
      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Nightly Breakdown</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-light)' }}>
              {['Day', 'Bedtime', 'Wake Up', 'Duration', 'Quality'].map(h => (
                <th key={h} style={{ textAlign: h === 'Day' ? 'left' : 'right', padding: '0.8rem 0', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => {
              const qualityColor = row.quality === 'Excellent' ? '#22c55e' : row.quality === 'Good' ? 'var(--color-primary)' : row.quality === 'Fair' ? '#f59e0b' : '#ef4444';
              return (
                <tr key={row.day} style={{ borderBottom: i < data.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                  <td style={{ padding: '0.9rem 0', fontWeight: 600 }}>{row.day}</td>
                  <td style={{ padding: '0.9rem 0', textAlign: 'right', color: 'var(--text-secondary)' }}>{row.bedtime}</td>
                  <td style={{ padding: '0.9rem 0', textAlign: 'right', color: 'var(--text-secondary)' }}>{row.wakeup}</td>
                  <td style={{ padding: '0.9rem 0', textAlign: 'right', fontWeight: 600 }}>{row.hours}h</td>
                  <td style={{ padding: '0.9rem 0', textAlign: 'right' }}>
                    <span style={{ padding: '0.3rem 0.8rem', borderRadius: 'var(--radius-xl)', backgroundColor: qualityColor + '18', color: qualityColor, fontSize: '0.8rem', fontWeight: 600 }}>{row.quality}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
