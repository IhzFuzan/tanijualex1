'use client';
import { useState } from 'react';

export default function ProfilePage() {
  const [isFarmer, setIsFarmer] = useState(false);

  return (
    <div style={{ paddingBottom: '100px' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(160deg, #0f4d2e, #1a7a4a)', padding: '60px 20px 30px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, left: -30, width: 150, height: 150, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', border: '3px solid rgba(255,255,255,0.3)' }}>
          {isFarmer ? '👨‍🌾' : '😊'}
        </div>
        <h2 style={{ color: 'white', fontSize: '20px', fontWeight: 800, marginBottom: '4px' }}>Andi Pratama</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px' }}>andi.pratama@gmail.com</p>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '12px' }}>
          <span style={{ background: 'rgba(255,255,255,0.15)', borderRadius: '20px', padding: '4px 14px', color: 'white', fontSize: '12px', fontWeight: 600 }}>📍 Bandung</span>
          <span style={{ background: isFarmer ? '#f5832a' : 'rgba(255,255,255,0.15)', borderRadius: '20px', padding: '4px 14px', color: 'white', fontSize: '12px', fontWeight: 600 }}>{isFarmer ? '👨‍🌾 Petani' : '🛒 Pembeli'}</span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', margin: '-1px 16px 0', background: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
        {[
          { label: 'Pesanan', val: '23', emoji: '📦' },
          { label: 'Penghematan', val: 'Rp420rb', emoji: '💚' },
          { label: 'Petani Favorit', val: '7', emoji: '⭐' },
        ].map((s, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', borderRight: i < 2 ? '1px solid #f0f0f0' : 'none' }}>
            <div style={{ fontSize: '20px' }}>{s.emoji}</div>
            <p style={{ fontWeight: 800, fontSize: '15px', color: '#1a1a2e', marginTop: '3px' }}>{s.val}</p>
            <p style={{ fontSize: '11px', color: '#a0aec0' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Toggle Petani */}
      <div style={{ margin: '16px', background: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ fontWeight: 700, fontSize: '14px' }}>Mode Petani</p>
            <p style={{ color: '#a0aec0', fontSize: '12px' }}>Jual hasil panen Anda di TaniJual</p>
          </div>
          <div onClick={() => setIsFarmer(!isFarmer)} style={{ width: '50px', height: '26px', borderRadius: '13px', background: isFarmer ? '#1a7a4a' : '#e2e8f0', cursor: 'pointer', transition: 'all 0.3s', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '3px', left: isFarmer ? '26px' : '3px', width: '20px', height: '20px', borderRadius: '50%', background: 'white', transition: 'all 0.3s', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }} />
          </div>
        </div>
        {isFarmer && (
          <div style={{ marginTop: '14px', padding: '12px', background: '#e8f7ef', borderRadius: '12px', animation: 'slideUp 0.3s ease' }}>
            <p style={{ color: '#1a7a4a', fontWeight: 700, fontSize: '13px', marginBottom: '4px' }}>✅ Mode Petani Aktif!</p>
            <p style={{ color: '#2d6a4f', fontSize: '12px' }}>Anda bisa posting hasil panen sekarang. Buka dasbor petani untuk mulai berjualan.</p>
            <button style={{ marginTop: '10px', padding: '9px 18px', background: '#1a7a4a', color: 'white', border: 'none', borderRadius: '10px', fontFamily: 'Plus Jakarta Sans', fontSize: '13px', fontWeight: 700, cursor: 'pointer' }}>📊 Dasbor Petani →</button>
          </div>
        )}
      </div>

      {/* Menu */}
      <div style={{ margin: '0 16px' }}>
        {[
          { section: 'Akun', items: [
            { label: 'Edit Profil', emoji: '✏️' },
            { label: 'Alamat Tersimpan', emoji: '📍' },
            { label: 'Metode Pembayaran', emoji: '💳' },
          ]},
          { section: 'Aplikasi', items: [
            { label: 'Notifikasi', emoji: '🔔' },
            { label: 'Bantuan & FAQ', emoji: '❓' },
            { label: 'Tentang TaniJual', emoji: 'ℹ️' },
          ]},
        ].map((group, gi) => (
          <div key={gi} style={{ marginBottom: '16px' }}>
            <p style={{ fontSize: '12px', color: '#a0aec0', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '8px', paddingLeft: '4px' }}>{group.section}</p>
            <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
              {group.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '15px 16px', borderBottom: i < group.items.length - 1 ? '1px solid #f5f5f5' : 'none', cursor: 'pointer' }}>
                  <span style={{ fontSize: '20px' }}>{item.emoji}</span>
                  <span style={{ flex: 1, fontSize: '14px', fontWeight: 600, color: '#1a1a2e' }}>{item.label}</span>
                  <span style={{ color: '#a0aec0', fontSize: '16px' }}>›</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <button style={{ width: '100%', padding: '14px', background: '#fff0f0', border: 'none', borderRadius: '14px', color: '#e74c3c', fontFamily: 'Plus Jakarta Sans', fontSize: '14px', fontWeight: 700, cursor: 'pointer', marginTop: '4px' }}>
          🚪 Keluar
        </button>
      </div>

      {/* Tagline */}
      <div style={{ textAlign: 'center', margin: '24px 16px 0' }}>
        <p style={{ color: '#a0aec0', fontSize: '12px' }}>🌾 TaniJual v1.0.0</p>
        <p style={{ color: '#c8e6c9', fontSize: '11px', marginTop: '2px' }}>Menghubungkan petani & pembeli Indonesia</p>
      </div>
    </div>
  );
}
