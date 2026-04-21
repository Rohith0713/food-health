'use client';

import React from 'react';
import { useUserStore } from '@/store/useUserStore';
import { Clock, Utensils, Flame, Dumbbell, Moon, TrendingUp } from 'lucide-react';

const PAST_DAYS = [
  {
    date: 'April 20, 2026',
    entries: [
      { time: '07:15 AM', icon: Utensils, title: 'Overnight Oats with Banana', detail: '380 kcal • P: 14g • C: 58g • F: 10g', color: 'var(--color-primary)' },
      { time: '10:00 AM', icon: Dumbbell, title: 'Strength Training – Upper Body', detail: '320 kcal burned • 45 min', color: '#ef4444' },
      { time: '12:30 PM', icon: Utensils, title: 'Turkey Wrap with Veggies', detail: '410 kcal • P: 32g • C: 40g • F: 14g', color: 'var(--color-primary)' },
      { time: '03:00 PM', icon: Utensils, title: 'Apple & Almond Butter', detail: '190 kcal • P: 4g • C: 22g • F: 10g', color: 'var(--color-secondary)' },
      { time: '07:00 PM', icon: Utensils, title: 'Grilled Salmon with Brown Rice', detail: '520 kcal • P: 42g • C: 48g • F: 16g', color: 'var(--color-primary)' },
      { time: '10:30 PM', icon: Moon, title: 'Sleep – 7.5 hours', detail: 'Quality: Good • HRV: 62ms', color: '#6366f1' },
    ]
  },
  {
    date: 'April 19, 2026',
    entries: [
      { time: '07:30 AM', icon: Utensils, title: 'Scrambled Eggs & Avocado Toast', detail: '450 kcal • P: 22g • C: 34g • F: 26g', color: 'var(--color-primary)' },
      { time: '09:00 AM', icon: Dumbbell, title: 'Morning Cardio – 5k Run', detail: '380 kcal burned • 28 min', color: '#ef4444' },
      { time: '01:00 PM', icon: Utensils, title: 'Chicken Caesar Salad', detail: '390 kcal • P: 36g • C: 18g • F: 20g', color: 'var(--color-primary)' },
      { time: '06:30 PM', icon: Utensils, title: 'Pasta Primavera', detail: '480 kcal • P: 16g • C: 68g • F: 14g', color: 'var(--color-primary)' },
      { time: '10:15 PM', icon: Moon, title: 'Sleep – 8.0 hours', detail: 'Quality: Excellent • HRV: 68ms', color: '#6366f1' },
    ]
  },
];

export default function HistoryPage() {
  const activities = useUserStore(state => state.activities);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div>
        <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>HISTORY</p>
        <h1>Activity Timeline</h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Review your complete daily log of meals, workouts, and sleep.</p>
      </div>

      {/* Today */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
          <h3 style={{ fontSize: '1.1rem' }}>Today – April 21, 2026</h3>
        </div>
        {activities.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', padding: '1rem 0' }}>No entries logged today yet.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '1.5rem', borderLeft: '2px solid var(--border-light)' }}>
            {activities.map(a => (
              <div key={a.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-1.85rem', top: '4px', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-secondary)', border: '2px solid var(--bg-card)' }} />
                <div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>{a.time}</p>
                  <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{a.title}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{a.meta}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Past Days */}
      {PAST_DAYS.map(day => (
        <div key={day.date} className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <Clock size={16} color="var(--text-muted)" />
            <h3 style={{ fontSize: '1.1rem' }}>{day.date}</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '1.5rem', borderLeft: '2px solid var(--border-light)' }}>
            {day.entries.map((entry, i) => (
              <div key={i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-1.85rem', top: '4px', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: entry.color, border: '2px solid var(--bg-card)' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flex: 1 }}>
                  <entry.icon size={16} color={entry.color} style={{ flexShrink: 0 }} />
                  <div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>{entry.time}</p>
                    <p style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{entry.title}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{entry.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Day Summary */}
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
              <TrendingUp size={14} color="var(--color-primary)" />
              <span style={{ color: 'var(--text-secondary)' }}>Total Intake:</span>
              <span style={{ fontWeight: 600 }}>{day.entries.filter(e => e.icon === Utensils).length} meals</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
              <Flame size={14} color="#ef4444" />
              <span style={{ color: 'var(--text-secondary)' }}>Activities:</span>
              <span style={{ fontWeight: 600 }}>{day.entries.filter(e => e.icon === Dumbbell).length} workouts</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
