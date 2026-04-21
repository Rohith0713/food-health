'use client';

import React from 'react';

export default function PostWorkoutInsight() {
  return (
    <div className="card" style={{ 
      backgroundColor: 'var(--color-primary)', 
      color: 'white', 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Decorative Graphic (simulated with CSS circles) */}
      <div style={{ position: 'absolute', right: '-10%', bottom: '-20%', width: '150px', height: '150px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)' }} />
      <div style={{ position: 'absolute', right: '10%', bottom: '-10%', width: '100px', height: '100px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.05)' }} />

      <p style={{ fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
        OPTIMIZED NUTRITION
      </p>
      
      <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', lineHeight: 1.2, position: 'relative', zIndex: 1, color: 'white' }}>
        Post-Workout<br/>Recovery
      </h3>
      
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.5, marginBottom: '2rem', position: 'relative', zIndex: 1, flex: 1 }}>
        Based on your activity level, a protein-rich bowl with leafy greens is recommended today.
      </p>

      <button style={{
        backgroundColor: 'var(--bg-card)',
        color: 'var(--color-primary)',
        border: 'none',
        borderRadius: '20px',
        padding: '0.6rem 1.2rem',
        fontWeight: 600,
        fontSize: '0.8rem',
        alignSelf: 'flex-start',
        position: 'relative',
        zIndex: 1
      }}>
        EXPLORE RECIPES
      </button>
    </div>
  );
}
