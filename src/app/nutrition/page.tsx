'use client';

import React, { useState } from 'react';
import { Apple, Plus, Flame, Beef, Wheat, Droplets, Trash2 } from 'lucide-react';
import { useUserStore } from '@/store/useUserStore';

const QUICK_FOODS = [
  { title: 'Oatmeal with Berries', calories: 310, protein: 12, carbs: 52, fats: 8 },
  { title: 'Grilled Chicken Breast', calories: 280, protein: 42, carbs: 0, fats: 12 },
  { title: 'Greek Yogurt Parfait', calories: 220, protein: 18, carbs: 28, fats: 6 },
  { title: 'Salmon & Quinoa Bowl', calories: 480, protein: 38, carbs: 42, fats: 16 },
  { title: 'Protein Smoothie', calories: 340, protein: 30, carbs: 38, fats: 8 },
  { title: 'Mixed Nuts (30g)', calories: 180, protein: 5, carbs: 6, fats: 16 },
];

export default function NutritionPage() {
  const { activities, setLogModalOpen } = useUserStore();
  const [selectedDay] = useState('Today');

  const totalCalories = activities.reduce((s, a) => s + (a.calories || 0), 0);
  const totalProtein = activities.reduce((s, a) => s + (a.protein || 0), 0);
  const totalCarbs = activities.reduce((s, a) => s + (a.carbs || 0), 0);
  const totalFats = activities.reduce((s, a) => s + (a.fats || 0), 0);

  const goal = 2400;
  const pct = Math.min((totalCalories / goal) * 100, 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>NUTRITION</p>
          <h1>Food & Macros</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.3rem' }}>Track meals, monitor macronutrients, and optimize your diet.</p>
        </div>
        <button onClick={() => setLogModalOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.7rem 1.2rem', borderRadius: 'var(--radius-xl)', backgroundColor: 'var(--color-primary)', color: 'white', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
          <Plus size={16} /> Log Meal
        </button>
      </div>

      {/* Day Selector */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {['Yesterday', 'Today', 'This Week'].map(d => (
          <button key={d} style={{ padding: '0.5rem 1rem', borderRadius: 'var(--radius-xl)', border: d === selectedDay ? '2px solid var(--color-primary)' : '1px solid var(--border-light)', backgroundColor: d === selectedDay ? 'var(--color-primary)' : 'transparent', color: d === selectedDay ? 'white' : 'var(--text-secondary)', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>{d}</button>
        ))}
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <Flame size={22} color="var(--color-primary)" style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '1.8rem', fontWeight: 700 }}>{totalCalories}</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>of {goal} kcal</p>
          <div style={{ height: '4px', borderRadius: '2px', backgroundColor: 'var(--border-light)', marginTop: '0.8rem' }}>
            <div style={{ height: '100%', borderRadius: '2px', backgroundColor: 'var(--color-primary)', width: `${pct}%`, transition: 'width 0.5s ease' }} />
          </div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Beef size={22} color="#ef4444" style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '1.8rem', fontWeight: 700 }}>{totalProtein}g</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Protein</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Wheat size={22} color="#f59e0b" style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '1.8rem', fontWeight: 700 }}>{totalCarbs}g</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Carbs</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Droplets size={22} color="#3b82f6" style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '1.8rem', fontWeight: 700 }}>{totalFats}g</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Fats</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        {/* Meal Log */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Today&apos;s Meals</h3>
          {activities.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '3rem 0' }}>No meals logged yet. Click &quot;Log Meal&quot; to start tracking.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {activities.map((meal) => (
                <div key={meal.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)' }}>
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>{meal.title}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{meal.time} • P: {meal.protein || 0}g • C: {meal.carbs || 0}g • F: {meal.fats || 0}g</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>{meal.calories} kcal</span>
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Add */}
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Quick Add</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {QUICK_FOODS.map((food) => (
              <button key={food.title} onClick={() => {
                useUserStore.getState().addActivity({
                  title: food.title,
                  time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  meta: `${food.calories} kcal • Meal`,
                  calories: food.calories,
                  protein: food.protein,
                  carbs: food.carbs,
                  fats: food.fats,
                });
              }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.7rem 0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', background: 'none', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseOver={e => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-light)'}
              >
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{food.title}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{food.calories} kcal</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
