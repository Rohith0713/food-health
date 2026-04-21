'use client';

import Dashboard from "@/components/dashboard/Dashboard";

export default function Home() {
  return (
    <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <Dashboard />
    </main>
  );
}
