'use client';

import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [adminName, setAdminName] = useState("Admin SOD");
  const [adminInitial, setAdminInitial] = useState("A");

  useEffect(() => {
    try {
      const token = localStorage.getItem("admin_token");
      if (token) {
        const payloadStr = token.split(".")[1];
        const payload = JSON.parse(atob(payloadStr));
        if (payload.name) {
          setAdminName(payload.name);
          setAdminInitial(payload.name.charAt(0).toUpperCase());
        }
      }
    } catch (e) {
      console.error("Error decoding token:", e);
    }
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fdf9', fontFamily: "'Inter', sans-serif" }}>
      {/* SIDEBAR DI KIRI */}
      <Sidebar />

      {/* AREA KONTEN UTAMA DI KANAN */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }}>
        {/* Top Header */}
        <header style={{
          height: '64px',
          background: '#ffffff',
          borderBottom: '1px solid #e6f4ec',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          boxShadow: '0 1px 8px rgba(34,197,94,0.06)',
          flexShrink: 0,
          position: 'sticky',
          top: 0,
          zIndex: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '8px', height: '8px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #16a34a, #4ade80)',
              boxShadow: '0 0 6px rgba(22,163,74,0.5)',
            }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#15803d' }}>Panel Admin</span>
            <span style={{ fontSize: '14px', color: '#d1fae5', margin: '0 4px' }}>·</span>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>Sayur on Delivery</span>
          </div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '20px',
            padding: '5px 12px 5px 6px',
          }}>
            <div style={{
              width: '28px', height: '28px',
              background: 'linear-gradient(135deg, #16a34a, #4ade80)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: 700, color: 'white',
            }}>{adminInitial}</div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#15803d' }}>{adminName}</span>
          </div>
        </header>

        {/* Page Content */}
        <div style={{ padding: '28px 32px', flex: 1 }}>
          {children}
        </div>
      </main>
    </div>
  );
}