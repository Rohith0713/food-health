'use client';

import React, { useState, useMemo } from 'react';
import { Search, Loader2, CheckCircle2 } from 'lucide-react';
import { meals, Meal } from '@/data/meals';
import styles from './FoodLogger.module.css';
import { motion, AnimatePresence } from 'framer-motion';

export default function FoodLogger() {
  const [query, setQuery] = useState('');
  const [logs, setLogs] = useState<Meal[]>([]);
  const [syncing, setSyncing] = useState(false);

  const suggestions = useMemo(() => {
    if (!query) return [];
    return meals.filter(m => 
      m.name.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);
  }, [query]);

  const addLog = (meal: Meal) => {
    // Local-first: Update instantly
    setLogs(prev => [meal, ...prev]);
    setQuery('');
    
    // Simulate Sync
    setSyncing(true);
    setTimeout(() => setSyncing(false), 800);
  };

  return (
    <div className={styles.container}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.2rem' }}>Real-Time Food Logging</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {syncing ? (
            <>
              <Loader2 size={12} className="animate-spin" />
              <span>Syncing to edge...</span>
            </>
          ) : (
            <>
              <CheckCircle2 size={12} color="var(--accent-green)" />
              <span>Optimistic Sync Active</span>
            </>
          )}
        </div>
      </div>

      <div className={styles.searchWrapper}>
        <Search className={styles.searchIcon} size={18} />
        <input 
          type="text" 
          className={styles.searchInput}
          placeholder="What did you eat? (e.g. Avocado Toast)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <AnimatePresence>
          {suggestions.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={styles.suggestions}
            >
              {suggestions.map(meal => (
                <div 
                  key={meal.id} 
                  className={styles.suggestionItem}
                  onClick={() => addLog(meal)}
                >
                  <div>
                    <p style={{ fontWeight: 600 }}>{meal.name}</p>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{meal.type}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 600, color: 'var(--accent-cyan)' }}>{meal.calories} kcal</p>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{meal.protein}g protein</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.timeline}>
        <AnimatePresence initial={false}>
          {logs.map((log, index) => (
            <motion.div 
              key={`${log.id}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={styles.logItem}
            >
              <div className={styles.logInfo}>
                <h4>{log.name}</h4>
                <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {log.type}</span>
              </div>
              <div className={styles.logMacros}>
                <p style={{ fontWeight: 700 }}>+{log.calories}</p>
                <span style={{ color: 'var(--text-secondary)' }}>{log.protein}p {log.carbs}c {log.fats}f</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {logs.length === 0 && (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem', fontSize: '0.9rem' }}>
            No meals logged yet today. Use the search above to start tracking.
          </p>
        )}
      </div>
    </div>
  );
}
