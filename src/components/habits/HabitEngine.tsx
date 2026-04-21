'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Zap, Brain } from 'lucide-react';
import styles from './HabitEngine.module.css';

export default function HabitEngine() {
  const streaks = 14;
  const nextMilestone = 21;
  const progress = (streaks / nextMilestone) * 100;

  return (
    <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Brain size={24} color="var(--accent-purple)" />
          <h3 style={{ fontSize: '1.2rem' }}>Behavioral Habit Engine</h3>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 600 }}>PREDICTIVE MODE ACTIVE</div>
      </div>

      <div className={styles.streakContainer}>
        <div className={styles.streakCircle}>
          <Zap size={32} color="var(--accent-cyan)" fill="var(--accent-cyan)" />
          <span className={styles.streakValue}>{streaks}</span>
          <span className={styles.streakLabel}>Day Streak</span>
        </div>
        
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            <span>Road to Master Archivist</span>
            <span style={{ color: 'var(--text-secondary)' }}>{streaks}/{nextMilestone} days</span>
          </div>
          <div className={styles.progressBarContainer}>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className={styles.progressBar} 
            />
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            You&apos;re in the top 5% of users with consistent morning protein intake. Keep it up!
          </p>
        </div>
      </div>

      <div className={styles.predictionsGrid}>
        <div className={styles.predictionCard}>
          <Calendar size={18} />
          <div>
            <p className={styles.predTitle}>Pattern Detected</p>
            <p className={styles.predDesc}>You usually snack at 10 PM on Tuesdays. Try a lighter dinner today to compensate.</p>
          </div>
        </div>
        <div className={styles.predictionCard} style={{ borderLeftColor: 'var(--accent-purple)' }}>
          <Sparkles size={18} />
          <div>
            <p className={styles.predTitle}>Smart Nudge</p>
            <p className={styles.predDesc}>Try a 10-min walk after lunch. It boosts your afternoon metabolic efficiency by 15%.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
