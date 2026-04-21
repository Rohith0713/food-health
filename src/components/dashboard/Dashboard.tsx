'use client';

import React from 'react';
import { Flame } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';
import DailyEnergy from './DailyEnergy';
import Macronutrients from './Macronutrients';
import HabitsList from './HabitsList';
import PostWorkoutInsight from './PostWorkoutInsight';
import SleepAnalysis from './SleepAnalysis';
import RecentActivity from './RecentActivity';

export default function Dashboard() {
  const user = useUserStore(state => state.user);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            DAILY OVERVIEW
          </p>
          <h1 style={{ marginBottom: '0.5rem' }}>Welcome back, {user?.name || 'Explorer'}.</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Your metabolic health is <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Optimal</span> today.
          </p>
        </div>

        <div style={{ 
          backgroundColor: 'var(--bg-sidebar)', 
          padding: '1rem 1.5rem', 
          borderRadius: 'var(--radius-xl)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.05em' }}>WEEKLY STREAK</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-primary)' }}>12</span>
            <Flame size={18} color="var(--color-primary)" fill="var(--color-primary)" />
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '2rem',
        alignItems: 'stretch'
      }}>
        {/* Row 1 */}
        <DailyEnergy />
        <Macronutrients />
        <HabitsList />

        {/* Row 2 */}
        <PostWorkoutInsight />
        <SleepAnalysis />
        <RecentActivity />
      </div>

    </div>
  );
}
