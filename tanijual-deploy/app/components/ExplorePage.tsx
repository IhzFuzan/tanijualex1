'use client';
import { useState } from 'react';

const farmers = [
  { id: 1, name: 'Pak Budi Santoso', location: 'Lembang, Bandung Barat', specialty: 'Sayuran Organik', emoji: '👨‍🌾', rating: 4.9, products: 12, avatar: '🧑‍🌾', bg: '#e8f7ef', since: '2019', sold: '2.3rb', verified: true },
  { id: 2, name: 'Bu Sari Rahayu', location: 'Garut', specialty: 'Rempah & Cabai', emoji: '👩‍🌾', rating: 4.8, products: 8, avatar: '👩‍🌾', bg: '#fff0f0', since: '2020', sold: '1.8rb', verified: true },
  { id: 3, name: 'Pak Slamet Widodo', location: 'Indramayu', specialty: 'Buah Tropis', emoji: '👨‍🌾', rating: 5.0, products: 15, avatar: '🧑', bg: '#fffcf0', since: '2018', sold: '4.1rb', verified: true },
  { id: 4, name: 'Pak Agus Mulyana', location: 'Cianjur', specialty: 'Sayuran Hijau', emoji: '👨‍🌾', rating: 4.7, products: 10, avatar: '👴', bg: '#f0fff4', since: '2021', sold: '1.1rb', verified: false },
];

const trendingItems = [
  { name: 'Bayam', growth: '+45%', emoji: '🥬', reason: 'Musim panen' },
  { name: 'Mangga', growth: '+38%', emoji: '🥭', reason: 'Musim buah' },
  { name: 'Cabai', growth: '+62%', emoji: '🌶️', reason: 'Permintaan tinggi' },
  { name: 'Tomat', growth: '+29%', emoji: '🍅', reason: 'Panen melimpah' },
];

export default function ExplorePage({ onFarmerClick }: { onFarmerClick?: (f: any) => void }) {
  const [search, setSearch] = useState('');

  return (
    <div style={{ padding: '60px 16px 100px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '4px', fontFamily: 'Playfair Display' }}>Jelajah 🔍</h2>
      <p style={{ fontSize: '13px', color: '#a0aec0', marginBottom: '16px' }}>Temukan petani & produk terbaik</p>
      
      {/* Search Bar */}
      <div style={{ background: 'white', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', marginBottom: '20px' }}>
        <span style={{ fontSize: '18px' }}>🔍</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari petani atau komoditas..." style={{ flex: 1, border: 'none', outline: 'none', fontSize: '14px', fontFamily: 'Plus Jakarta Sans', color: '#1a1a2e', background: 'transparent' }} />
      </div>

      {/* Trending */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '12px', color: '#1a1a2e' }}>📈 Trending Hari Ini</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {trendingItems.map((t, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '14px', padding: '14px', display: 'flex', gap: '10px', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', cursor: 'pointer' }}>
              <span style={{ fontSize: '30px' }}>{t.emoji}</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: '14px' }}>{t.name}</p>
                <p style={{ color: '#25a862', fontSize: '12px', fontWeight: 700 }}>{t.growth}</p>
                <p style={{ color: '#a0aec0', fontSize: '11px' }}>{t.reason}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Farmers */}
      <div>
        <h3 style={{ fontSize: '15px', fontWeight: 800, marginBottom: '12px', color: '#1a1a2e' }}>👨‍🌾 Petani Terpercaya</h3>
        {farmers.filter(f => !search || f.name.toLowerCase().includes(search.toLowerCase()) || f.specialty.toLowerCase().includes(search.toLowerCase())).map((farmer, i) => (
          <div key={farmer.id} onClick={() => onFarmerClick?.(farmer)} style={{ background: 'white', borderRadius: '16px', padding: '14px', marginBottom: '12px', display: 'flex', gap: '12px', alignItems: 'flex-start', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', cursor: 'pointer', animation: `slideUp 0.3s ease ${i * 0.06}s both` }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: farmer.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', flexShrink: 0 }}>{farmer.avatar}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <p style={{ fontWeight: 700, fontSize: '14px' }}>{farmer.name}</p>
                    {farmer.verified && <span style={{ fontSize: '14px' }}>✅</span>}
                  </div>
                  <p style={{ fontSize: '12px', color: '#a0aec0' }}>📍 {farmer.location}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ color: '#f5832a', fontSize: '13px', fontWeight: 700 }}>⭐ {farmer.rating}</p>
                  <p style={{ color: '#a0aec0', fontSize: '11px' }}>{farmer.sold} terjual</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
                <span style={{ background: '#e8f7ef', color: '#1a7a4a', fontSize: '11px', fontWeight: 600, padding: '3px 8px', borderRadius: '8px' }}>🌿 {farmer.specialty}</span>
                <span style={{ background: '#f5f5f5', color: '#666', fontSize: '11px', fontWeight: 600, padding: '3px 8px', borderRadius: '8px' }}>📦 {farmer.products} produk</span>
                <span style={{ background: '#f5f5f5', color: '#666', fontSize: '11px', fontWeight: 600, padding: '3px 8px', borderRadius: '8px' }}>🕐 Sejak {farmer.since}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Map teaser */}
      <div style={{ background: 'linear-gradient(135deg, #1a2e50, #2c4a7c)', borderRadius: '16px', padding: '20px', marginTop: '8px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>🗺️ TEMUKAN PETANI TERDEKAT</p>
        <h3 style={{ color: 'white', fontSize: '17px', fontWeight: 800, marginBottom: '8px' }}>2.847 Petani di Sekitar Anda</h3>
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '12px', marginBottom: '14px' }}>Radius 50km dari Bandung</p>
        <button style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.15)', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '10px', color: 'white', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans', backdropFilter: 'blur(10px)' }}>
          Buka Peta 📍
        </button>
      </div>
    </div>
  );
}
