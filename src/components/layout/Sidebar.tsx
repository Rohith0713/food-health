'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Activity, 
  Apple, 
  Moon, 
  Stethoscope, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';

import { useUserStore } from '@/store/useUserStore';

const MENU_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Biometrics', icon: Activity, path: '/biometrics' },
  { name: 'Nutrition', icon: Apple, path: '/nutrition' },
  { name: 'Sleep', icon: Moon, path: '/sleep' },
  { name: 'Consultation', icon: Stethoscope, path: '/consultation' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const logout = useUserStore(state => state.logout);

  return (
    <aside className="app-sidebar" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '1.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Sanctuary Health
        </h2>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Health Dashboard</p>
        <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Vitals & Analytics</p>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {MENU_ITEMS.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link 
              key={item.name} 
              href={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.8rem 1rem',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'var(--color-primary)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--bg-card)' : 'transparent',
                fontWeight: isActive ? 600 : 500,
                transition: 'all 0.2s ease'
              }}
            >
              <item.icon size={20} color={isActive ? 'var(--color-secondary)' : 'var(--text-secondary)'} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: 'auto' }}>
        <button style={{
          width: '100%',
          padding: '0.9rem',
          borderRadius: 'var(--radius-xl)',
          backgroundColor: 'var(--color-primary)',
          color: 'white',
          fontWeight: 600,
          border: 'none',
          marginBottom: '1rem'
        }}>
          Book Consultation
        </button>

        <button style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'none', border: 'none', color: 'var(--text-secondary)', padding: '0.5rem', fontWeight: 500 }}>
          <HelpCircle size={20} /> Help
        </button>
        <button onClick={() => logout()} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'none', border: 'none', color: 'var(--text-secondary)', padding: '0.5rem', fontWeight: 500, cursor: 'pointer' }}>
          <LogOut size={20} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
