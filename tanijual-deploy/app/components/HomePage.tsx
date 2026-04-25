'use client';
import { useState } from 'react';

const commodities = [
  { id: 1, name: 'Tomat Segar', farmer: 'Pak Budi · Lembang', price: 'Rp 8.500/kg', originalPrice: 'Rp 12.000/kg', stock: '45 kg', location: 'Bandung Barat', freshness: '2 hari', emoji: '🍅', category: 'Sayuran', color: '#ff6b6b', bg: '#fff5f5', rating: 4.9, sold: 234, isFlash: true },
  { id: 2, name: 'Cabai Merah', farmer: 'Bu Sari · Garut', price: 'Rp 28.000/kg', originalPrice: 'Rp 35.000/kg', stock: '20 kg', location: 'Garut', freshness: '1 hari', emoji: '🌶️', category: 'Rempah', color: '#e74c3c', bg: '#fff0f0', rating: 4.8, sold: 189, isFlash: false },
  { id: 3, name: 'Bayam Hijau', farmer: 'Pak Agus · Cianjur', price: 'Rp 4.000/ikat', originalPrice: 'Rp 6.000/ikat', stock: '80 ikat', location: 'Cianjur', freshness: 'Dipanen hari ini', emoji: '🥬', category: 'Sayuran', color: '#27ae60', bg: '#f0fff4', rating: 4.7, sold: 312, isFlash: true },
  { id: 4, name: 'Pisang Ambon', farmer: 'Pak Heru · Tasikmalaya', price: 'Rp 12.000/sisir', originalPrice: 'Rp 18.000/sisir', stock: '30 sisir', location: 'Tasikmalaya', freshness: '3 hari', emoji: '🍌', category: 'Buah', color: '#f1c40f', bg: '#fffdf0', rating: 4.9, sold: 156, isFlash: false },
  { id: 5, name: 'Jeruk Medan', farmer: 'Bu Dewi · Sukabumi', price: 'Rp 15.000/kg', originalPrice: 'Rp 20.000/kg', stock: '60 kg', location: 'Sukabumi', freshness: '4 hari', emoji: '🍊', category: 'Buah', color: '#e67e22', bg: '#fff8f0', rating: 4.8, sold: 203, isFlash: true },
  { id: 6, name: 'Wortel Baby', farmer: 'Pak Dedi · Pangalengan', price: 'Rp 9.000/kg', originalPrice: 'Rp 13.000/kg', stock: '35 kg', location: 'Bandung Selatan', freshness: '5 hari', emoji: '🥕', category: 'Sayuran', color: '#e67e22', bg: '#fff4e8', rating: 4.6, sold: 98, isFlash: false },
  { id: 7, name: 'Kangkung', farmer: 'Bu Rina · Subang', price: 'Rp 3.500/ikat', originalPrice: 'Rp 5.000/ikat', stock: '120 ikat', location: 'Subang', freshness: 'Dipanen hari ini', emoji: '🌿', category: 'Sayuran', color: '#2ecc71', bg: '#f0fff8', rating: 4.5, sold: 445, isFlash: false },
  { id: 8, name: 'Mangga Harum Manis', farmer: 'Pak Slamet · Indramayu', price: 'Rp 18.000/kg', originalPrice: 'Rp 25.000/kg', stock: '50 kg', location: 'Indramayu', freshness: '3 hari', emoji: '🥭', category: 'Buah', color: '#f39c12', bg: '#fffcf0', rating: 5.0, sold: 267, isFlash: true },
];

const categories = ['Semua', 'Sayuran', 'Buah', 'Rempah', 'Umbi'];
const banners = [
  { bg: 'linear-gradient(135deg, #1a7a4a, #25a862)', title: 'Panen Hari Ini', subtitle: 'Langsung dari kebun, tanpa perantara', emoji: '🌾', badge: 'SEGAR BANGET' },
  { bg: 'linear-gradient(135deg, #e67e22, #f5832a)', title: 'Flash Sale Pagi', subtitle: 'Diskon hingga 40% sebelum jam 10.00', emoji: '⚡', badge: 'LIMITED' },
  { bg: 'linear-gradient(135deg, #2c3e50, #3498db)', title: 'Gratis Ongkir', subtitle: 'Untuk pembelian di atas Rp 100.000', emoji: '🚚', badge: 'PROMO' },
];

export default function HomePage({ onProductClick }: { onProductClick: (p: any) => void }) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [bannerIdx, setBannerIdx] = useState(0);
  const [cart, setCart] = useState<number[]>([]);

  const filtered = activeCategory === 'Semua' ? commodities : commodities.filter(c => c.category === activeCategory);

  const addToCart = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCart(prev => [...prev, id]);
  };

  return (
    <div style={{ paddingBottom: '90px' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(160deg, #0f4d2e 0%, #1a7a4a 60%, #25a862 100%)', padding: '52px 20px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: -50, left: -20, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', fontWeight: 500 }}>Selamat pagi 👋</p>
            <h2 style={{ color: 'white', fontSize: '22px', fontWeight: 800, fontFamily: 'Plus Jakarta Sans', marginTop: '2px' }}>Andi Pratama</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
              <span style={{ fontSize: '12px' }}>📍</span>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Bandung, Jawa Barat</span>
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', cursor: 'pointer' }}>🔔</div>
            <div style={{ position: 'absolute', top: -2, right: -2, width: '12px', height: '12px', borderRadius: '50%', background: '#f5832a', border: '2px solid #1a7a4a' }} />
          </div>
        </div>
        
        {/* Search */}
        <div style={{ background: 'white', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 16px', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
          <span style={{ fontSize: '18px' }}>🔍</span>
          <span style={{ color: '#a0aec0', fontSize: '14px', fontWeight: 500 }}>Cari sayuran, buah, rempah...</span>
          <div style={{ marginLeft: 'auto', background: '#e8f7ef', borderRadius: '8px', padding: '4px 10px' }}>
            <span style={{ fontSize: '11px', color: '#1a7a4a', fontWeight: 700 }}>Filter</span>
          </div>
        </div>
      </div>

      {/* Banner Carousel */}
      <div style={{ margin: '-40px 16px 0', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }}>
        <div style={{ background: banners[bannerIdx].bg, padding: '20px', minHeight: '130px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }} onClick={() => setBannerIdx((bannerIdx + 1) % banners.length)}>
          <div>
            <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: '20px', padding: '3px 10px', display: 'inline-block', marginBottom: '8px' }}>
              <span style={{ color: 'white', fontSize: '10px', fontWeight: 700, letterSpacing: '1px' }}>{banners[bannerIdx].badge}</span>
            </div>
            <h3 style={{ color: 'white', fontSize: '20px', fontWeight: 800, fontFamily: 'Playfair Display', lineHeight: 1.2 }}>{banners[bannerIdx].title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', marginTop: '4px', fontWeight: 500 }}>{banners[bannerIdx].subtitle}</p>
          </div>
          <div style={{ fontSize: '55px', animation: 'float 3s ease-in-out infinite' }}>{banners[bannerIdx].emoji}</div>
        </div>
        <div style={{ background: 'white', display: 'flex', justifyContent: 'center', gap: '6px', padding: '8px' }}>
          {banners.map((_, i) => <div key={i} style={{ width: i === bannerIdx ? '20px' : '6px', height: '6px', borderRadius: '3px', background: i === bannerIdx ? '#1a7a4a' : '#e2e8f0', transition: 'all 0.3s' }} />)}
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'flex', gap: '10px', margin: '16px 16px 0', padding: '14px 16px', background: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        {[
          { label: 'Petani Aktif', value: '2.847', emoji: '👨‍🌾' },
          { label: 'Produk Segar', value: '1.203', emoji: '🥦' },
          { label: 'Penghematan', value: 'Rp550T', emoji: '💰' },
        ].map((stat, i) => (
          <div key={i} style={{ flex: 1, textAlign: 'center', padding: '6px 0', borderRight: i < 2 ? '1px solid #f0f0f0' : 'none' }}>
            <div style={{ fontSize: '18px' }}>{stat.emoji}</div>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#1a7a4a', marginTop: '2px' }}>{stat.value}</div>
            <div style={{ fontSize: '10px', color: '#a0aec0', fontWeight: 500 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Flash Sale Section */}
      <div style={{ padding: '20px 16px 8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px' }}>⚡</span>
            <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#1a1a2e' }}>Flash Sale</h3>
            <div style={{ background: '#ff4757', borderRadius: '6px', padding: '2px 8px' }}>
              <span style={{ color: 'white', fontSize: '11px', fontWeight: 700 }}>02:34:18</span>
            </div>
          </div>
          <span style={{ color: '#1a7a4a', fontSize: '13px', fontWeight: 600 }}>Lihat semua →</span>
        </div>
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
          {commodities.filter(c => c.isFlash).map(item => (
            <div key={item.id} onClick={() => onProductClick(item)} style={{ minWidth: '150px', background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', cursor: 'pointer', flexShrink: 0 }}>
              <div style={{ background: item.bg, height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px', position: 'relative' }}>
                {item.emoji}
                <div style={{ position: 'absolute', top: '8px', left: '8px', background: '#ff4757', borderRadius: '6px', padding: '2px 6px' }}>
                  <span style={{ color: 'white', fontSize: '10px', fontWeight: 700 }}>-30%</span>
                </div>
              </div>
              <div style={{ padding: '10px 12px' }}>
                <p style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e', marginBottom: '2px' }}>{item.name}</p>
                <p style={{ fontSize: '11px', color: '#a0aec0', marginBottom: '6px' }}>{item.farmer}</p>
                <p style={{ fontSize: '14px', fontWeight: 800, color: '#1a7a4a' }}>{item.price}</p>
                <p style={{ fontSize: '11px', color: '#a0aec0', textDecoration: 'line-through' }}>{item.originalPrice}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div style={{ padding: '8px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800, color: '#1a1a2e' }}>🥗 Produk Segar</h3>
          <span style={{ color: '#1a7a4a', fontSize: '13px', fontWeight: 600 }}>Lihat semua →</span>
        </div>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', marginBottom: '16px' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: '7px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer', fontFamily: 'Plus Jakarta Sans',
              fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap', flexShrink: 0, transition: 'all 0.2s',
              background: activeCategory === cat ? '#1a7a4a' : 'white',
              color: activeCategory === cat ? 'white' : '#4a5568',
              boxShadow: activeCategory === cat ? '0 4px 12px rgba(26,122,74,0.35)' : '0 2px 6px rgba(0,0,0,0.06)',
            }}>{cat}</button>
          ))}
        </div>

        {/* Product Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          {filtered.map((item, i) => (
            <div key={item.id} onClick={() => onProductClick(item)} style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.07)', cursor: 'pointer', animation: `slideUp 0.3s ease ${i * 0.05}s both` }}>
              <div style={{ background: item.bg, height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '55px', position: 'relative' }}>
                {item.emoji}
                {item.isFlash && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', background: '#ff4757', borderRadius: '6px', padding: '2px 6px' }}>
                    <span style={{ color: 'white', fontSize: '9px', fontWeight: 700 }}>⚡</span>
                  </div>
                )}
                <div style={{ position: 'absolute', bottom: '6px', left: '8px', background: 'rgba(0,0,0,0.4)', borderRadius: '8px', padding: '2px 7px' }}>
                  <span style={{ color: 'white', fontSize: '10px', fontWeight: 600 }}>📦 {item.stock}</span>
                </div>
              </div>
              <div style={{ padding: '12px' }}>
                <p style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e', marginBottom: '2px', lineHeight: 1.3 }}>{item.name}</p>
                <p style={{ fontSize: '11px', color: '#a0aec0', marginBottom: '2px' }}>👨‍🌾 {item.farmer}</p>
                <p style={{ fontSize: '11px', color: item.freshness.includes('hari ini') ? '#1a7a4a' : '#a0aec0', fontWeight: item.freshness.includes('hari ini') ? 700 : 400, marginBottom: '8px' }}>
                  {item.freshness.includes('hari ini') ? '✅' : '🕐'} {item.freshness}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: 800, color: '#1a7a4a' }}>{item.price}</p>
                    <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#f5832a' }}>⭐ {item.rating}</span>
                      <span style={{ fontSize: '10px', color: '#a0aec0' }}>({item.sold})</span>
                    </div>
                  </div>
                  <button onClick={(e) => addToCart(item.id, e)} style={{
                    width: '32px', height: '32px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                    background: cart.includes(item.id) ? '#e8f7ef' : 'linear-gradient(135deg, #25a862, #1a7a4a)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px',
                    boxShadow: '0 3px 10px rgba(26,122,74,0.3)',
                  }}>
                    {cart.includes(item.id) ? '✅' : '+'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Info Banner */}
      <div style={{ margin: '20px 16px', padding: '16px', background: 'linear-gradient(135deg, #fff8f0, #fff3e5)', borderRadius: '16px', border: '1px solid #ffe0c0', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '28px' }}>♻️</span>
        <div>
          <p style={{ fontSize: '13px', fontWeight: 700, color: '#8b5e3c', marginBottom: '4px' }}>Kurangi Pemborosan Pangan</p>
          <p style={{ fontSize: '12px', color: '#a07050', lineHeight: 1.5 }}>31% pangan hilang setiap tahun. Beli langsung dari petani = hemat Rp550T kerugian nasional.</p>
        </div>
      </div>
    </div>
  );
}
