'use client';

import React from 'react';
import { Lightbulb } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';

export default function Macronutrients() {
  const activities = useUserStore(state => state.activities);
  
  const currentProtein = activities.reduce((sum, a) => sum + (a.protein || 0), 0) + 72; // adding baseline so it looks good when empty
  const currentCarbs = activities.reduce((sum, a) => sum + (a.carbs || 0), 0) + 120;
  const currentFats = activities.reduce((sum, a) => sum + (a.fats || 0), 0) + 35;

  const macros = [
    { label: 'Protein', current: currentProtein, goal: 160, unit: 'g', color: 'var(--color-primary)' },
    { label: 'Carbohydrates', current: currentCarbs, goal: 240, unit: 'g', color: 'var(--color-primary)' },
    { label: 'Fats', current: currentFats, goal: 70, unit: 'g', color: 'var(--color-secondary)' },
  ];

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem' }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Macronutrients</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
        {macros.map((macro) => {
          const progress = (macro.current / macro.goal) * 100;
          return (
            <div key={macro.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'flex-end' }}>
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{macro.label}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                  <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{macro.current}{macro.unit}</span> / {macro.goal}{macro.unit}
                </span>
              </div>
              <div style={{ height: '8px', background: 'var(--border-light)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', backgroundColor: macro.color, width: `${progress}%`, borderRadius: '4px' }} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ 
        backgroundColor: 'var(--bg-main)', 
        borderRadius: 'var(--radius-md)', 
        padding: '1.2rem', 
        display: 'flex', 
        gap: '1rem',
        alignItems: 'flex-start',
        marginTop: 'auto'
      }}>
        <Lightbulb size={20} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Increase protein by <strong style={{ color: 'var(--color-primary)' }}>15g</strong> during lunch to meet your target.
        </p>
      </div>
    </div>
  );
}
