'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function SleepAnalysis() {
  return (
    <div className="card" style={{ backgroundColor: 'var(--bg-main)', display: 'flex', flexDirection: 'column', height: '100%', boxShadow: 'none' }}>
      <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--color-secondary)', marginBottom: '1rem' }}>
        SLEEP ANALYSIS
      </p>
      
      <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
        Consistent Timing
      </h3>
      
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem', flex: 1 }}>
        Your heart rate variability indicates high recovery. Bedtime at 10:30 PM is ideal for maximum growth hormone.
      </p>

      <button style={{
        background: 'none',
        border: 'none',
        color: 'var(--color-primary)',
        fontWeight: 600,
        fontSize: '0.9rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        alignSelf: 'flex-start',
        padding: 0
      }}>
        View Sleep Stats <ArrowUpRight size={16} />
      </button>
    </div>
  );
}
