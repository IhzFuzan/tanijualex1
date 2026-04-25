'use client';
import { useState } from 'react';

const navItems = [
  { id: 'home', label: 'Beranda', emoji: '🏠' },
  { id: 'explore', label: 'Jelajah', emoji: '🔍' },
  { id: 'cart', label: 'Keranjang', emoji: '🛒' },
  { id: 'orders', label: 'Pesanan', emoji: '📦' },
  { id: 'profile', label: 'Profil', emoji: '👤' },
];

export default function BottomNav({ active, onChange }: { active: string; onChange: (id: string) => void }) {
  return (
    <div style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: '430px',
      background: 'rgba(255,255,255,0.97)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid rgba(0,0,0,0.07)',
      zIndex: 100,
      padding: '8px 0 20px',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
    }}>
      {navItems.map(item => (
        <button key={item.id} onClick={() => onChange(item.id)}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px',
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '6px 12px', borderRadius: '12px',
            transition: 'all 0.2s ease',
            color: active === item.id ? '#1a7a4a' : '#a0aec0',
            transform: active === item.id ? 'scale(1.05)' : 'scale(1)',
          }}>
          <div style={{ fontSize: '22px', lineHeight: 1 }}>{item.emoji}</div>
          <span style={{ fontSize: '10px', fontWeight: active === item.id ? 700 : 500, fontFamily: 'Plus Jakarta Sans', letterSpacing: '0.3px' }}>
            {item.label}
          </span>
          {active === item.id && <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#1a7a4a', marginTop: '-1px' }} />}
        </button>
      ))}
    </div>
  );
}
