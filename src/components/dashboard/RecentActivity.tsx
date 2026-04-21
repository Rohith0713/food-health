'use client';

import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';

export default function RecentActivity() {
  const activities = useUserStore(state => state.activities);
  const setLogModalOpen = useUserStore(state => state.setLogModalOpen);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', gridRow: 'span 2' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>Recent Activity</h3>
        <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
          <SlidersHorizontal size={20} />
        </button>
      </div>

      <div style={{ flex: 1, position: 'relative', paddingLeft: '1rem' }}>
        {/* Vertical Line */}
        <div style={{ position: 'absolute', top: '10px', bottom: '10px', left: '16px', width: '2px', backgroundColor: 'var(--border-light)', zIndex: 0 }} />

        {activities.map((activity, idx) => (
          <div key={idx} style={{ position: 'relative', zIndex: 1, marginBottom: '2.5rem', display: 'flex', gap: '1.5rem' }}>
            <div style={{ 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%', 
              backgroundColor: 'var(--color-secondary)',
              border: '3px solid var(--bg-card)',
              position: 'relative',
              left: '1px',
              top: '5px'
            }} />
            
            <div style={{ paddingTop: '2px' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', fontWeight: 500 }}>
                {activity.time}
              </p>
              <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.3rem', lineHeight: 1.3 }}>
                {activity.title}
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {activity.meta}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => setLogModalOpen(true)}
        style={{
        marginTop: '1rem',
        padding: '0.8rem',
        width: '100%',
        backgroundColor: 'transparent',
        border: '1px solid var(--border-light)',
        borderRadius: 'var(--radius-md)',
        color: 'var(--text-main)',
        fontWeight: 600,
        fontSize: '0.9rem',
        transition: 'all 0.2s ease',
        cursor: 'pointer'
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--bg-main)';
        e.currentTarget.style.borderColor = 'var(--color-primary)';
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
        e.currentTarget.style.borderColor = 'var(--border-light)';
      }}
      >
        Add New Entry
      </button>
    </div>
  );
}
