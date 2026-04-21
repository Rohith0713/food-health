'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, User } from 'lucide-react';

import { useUserStore } from '@/store/useUserStore';

const TABS = [
  { name: 'Overview', path: '/' },
  { name: 'History', path: '/history' },
  { name: 'Community', path: '/community' },
  { name: 'Settings', path: '/settings' },
];

export default function TopNav() {
  const pathname = usePathname();
  const setLogModalOpen = useUserStore((state) => state.setLogModalOpen);

  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="app-topnav">
      <nav style={{ display: 'flex', gap: '2rem', height: '100%', alignItems: 'center' }}>
        {TABS.map((tab) => {
          const isActive = pathname === tab.path || (tab.path !== '/' && pathname.startsWith(tab.path));
          return (
            <Link
              key={tab.name}
              href={tab.path}
              style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                color: isActive ? 'var(--color-primary)' : 'var(--text-muted)',
                fontWeight: isActive ? 600 : 500,
                borderBottom: isActive ? '3px solid var(--color-primary)' : '3px solid transparent',
                position: 'relative',
                top: '1px',
                transition: 'color 0.2s',
                textDecoration: 'none'
              }}
            >
              {tab.name}
            </Link>
          );
        })}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {currentTime && (
          <span style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-secondary)', animation: 'pulse 2s infinite' }}></span>
            {currentTime}
          </span>
        )}
        <button 
          onClick={() => setLogModalOpen(true)}
          style={{
            padding: '0.6rem 1.2rem',
            borderRadius: 'var(--radius-xl)',
            backgroundColor: 'var(--color-primary)',
            color: 'white',
            fontWeight: 600,
            border: 'none',
            fontSize: '0.9rem'
          }}
        >
          Meal Log
        </button>
        <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
          <Bell size={20} />
        </button>
        <button style={{ background: 'var(--border-light)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
          <User size={18} />
        </button>
      </div>
    </header>
  );
}
