'use client';

import React, { useState } from 'react';
import { Droplet, Brain, PersonStanding, ArrowRight } from 'lucide-react';

export default function HabitsList() {
  const [habits, setHabits] = useState([
    { name: 'Hydration', icon: Droplet, completed: 2, total: 3 },
    { name: 'Mindfulness', icon: Brain, completed: 1, total: 3 },
    { name: 'Movement', icon: PersonStanding, completed: 3, total: 3 },
  ]);

  const incrementHabit = (index: number) => {
    setHabits(prev => {
      const newHabits = [...prev];
      if (newHabits[index].completed < newHabits[index].total) {
        newHabits[index].completed += 1;
      } else {
        newHabits[index].completed = 0; // reset trick for testing
      }
      return newHabits;
    });
  };

  return (
    <div className="card" style={{ backgroundColor: 'var(--bg-main)', display: 'flex', flexDirection: 'column', height: '100%', boxShadow: 'none' }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Habits</h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
        {habits.map((habit, idx) => (
          <div 
            key={habit.name} 
            onClick={() => incrementHabit(idx)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <habit.icon size={18} color="var(--color-primary)" />
              <span style={{ fontSize: '0.95rem', fontWeight: 500, color: 'var(--text-main)', userSelect: 'none' }}>{habit.name}</span>
            </div>
            
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {Array.from({ length: habit.total }).map((_, i) => (
                <div 
                  key={i} 
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: i < habit.completed ? 'var(--color-primary)' : 'var(--border-light)',
                    transition: 'background-color 0.2s ease'
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <button style={{ 
        marginTop: 'auto', 
        paddingTop: '2rem', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.5rem', 
        background: 'none', 
        border: 'none', 
        color: 'var(--color-primary)', 
        fontWeight: 600, 
        fontSize: '0.9rem',
        cursor: 'pointer'
      }}>
        View All Habits <ArrowRight size={16} />
      </button>
    </div>
  );
}
