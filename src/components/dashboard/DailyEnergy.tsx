'use client';

import React, { useEffect } from 'react';
import { useUserStore } from '@/store/useUserStore';

export default function DailyEnergy() {
  const goal = 2400;
  const activities = useUserStore(state => state.activities);
  const liveBurned = useUserStore(state => state.liveBurned);
  const incrementBurned = useUserStore(state => state.incrementBurned);

  useEffect(() => {
    const timer = setInterval(() => {
      incrementBurned();
    }, 5000); // Burns 1 kcal every 5 seconds to simulate BMR
    return () => clearInterval(timer);
  }, [incrementBurned]);

  const consumed = activities.filter(a => a.calories > 0).reduce((sum, a) => sum + a.calories, 0);
  const burned = Math.abs(activities.filter(a => a.calories < 0).reduce((sum, a) => sum + a.calories, 0)) + 245 + liveBurned; // baseline burn + live burn
  const remaining = goal - consumed + burned;
  
  const progress = (consumed / goal) * 100;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Daily Energy</h3>
      
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <svg style={{ transform: 'rotate(-90deg)', width: '220px', height: '220px' }}>
          <circle 
            cx="110" cy="110" r="90" 
            style={{ fill: 'none', stroke: 'var(--border-light)', strokeWidth: '14' }} 
          />
          <circle 
            cx="110" cy="110" r="90" 
            style={{ 
              fill: 'none', 
              stroke: 'var(--color-primary)', 
              strokeWidth: '14', 
              strokeLinecap: 'round',
              strokeDasharray: '565', // 2 * PI * 90
              strokeDashoffset: 565 - (565 * progress) / 100,
              transition: 'stroke-dashoffset 1s ease-out'
            }} 
          />
        </svg>
        <div style={{ position: 'absolute', textAlign: 'center', display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-main)', letterSpacing: '-0.03em' }}>
            {remaining.toLocaleString()}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.05em' }}>
            KCAL REMAINING
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)', marginTop: '2rem' }}>
        <div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Consumed</p>
          <p style={{ fontSize: '1.2rem', fontWeight: 600 }}><span style={{ color: 'var(--text-main)' }}>{consumed}</span> <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>kcal</span></p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>Burned</p>
          <p style={{ fontSize: '1.2rem', fontWeight: 600 }}><span style={{ color: 'var(--text-main)' }}>{burned}</span> <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>kcal</span></p>
        </div>
      </div>
    </div>
  );
}
