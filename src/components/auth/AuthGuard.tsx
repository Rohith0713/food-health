'use client';

import React, { useEffect } from 'react';
import { useUserStore } from '@/store/useUserStore';
import AuthPage from './AuthPage';
import Sidebar from '@/components/layout/Sidebar';
import TopNav from '@/components/layout/TopNav';
import FoodLoggerModal from '@/components/logging/FoodLoggerModal';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isAuthLoading, checkAuth } = useUserStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isAuthLoading) {
    return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading application...</div>;
  }

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <>
      <div className="app-layout">
        <Sidebar />
        <div className="app-main">
          <TopNav />
          <main className="app-content">
            {children}
          </main>
        </div>
      </div>
      <FoodLoggerModal />
    </>
  );
}
