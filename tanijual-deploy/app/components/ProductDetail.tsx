'use client';
import { useState } from 'react';

export default function ProductDetail({ product, onBack }: { product: any; onBack: () => void }) {
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('detail');
  const [added, setAdded] = useState(false);

  const reviews = [
    { name: 'Ibu Siti', rating: 5, text: 'Bayamnya segar banget! Baru dipetik dan langsung dikirim. Recommended!', time: '2 jam lalu', avatar: '👩' },
    { name: 'Pak Joko', rating: 5, text: 'Harga jauh lebih murah dari pasar, kualitas malah lebih bagus. Petaninya juga ramah.', time: '1 hari lalu', avatar: '👨' },
    { name: 'Dewi R.', rating: 4, text: 'Segar dan bersih. Pengiriman cepat 2 jam sampai. Akan pesan lagi!', time: '3 hari lalu', avatar: '👩‍💼' },
  ];

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ paddingBottom: '100px', animation: 'slideUp 0.3s ease' }}>
      {/* Product Image Header */}
      <div style={{ background: product.bg, minHeight: '280px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '120px', position: 'relative' }}>
        <button onClick={onBack} style={{ position: 'absolute', top: '50px', left: '16px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>←</button>
        <button style={{ position: 'absolute', top: '50px', right: '16px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none', cursor: 'pointer', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>🤍</button>
        <div style={{ fontSize: '120px', animation: 'float 3s ease-in-out infinite' }}>{product.emoji}</div>
        {product.isFlash && (
          <div style={{ position: 'absolute', bottom: '16px', left: '16px', background: '#ff4757', borderRadius: '10px', padding: '6px 14px' }}>
            <span style={{ color: 'white', fontSize: '12px', fontWeight: 700 }}>⚡ FLASH SALE -30%</span>
          </div>
        )}
        <div style={{ position: 'absolute', bottom: '16px', right: '16px', background: 'rgba(255,255,255,0.9)', borderRadius: '10px', padding: '4px 12px' }}>
          <span style={{ fontSize: '11px', fontWeight: 600, color: product.freshness.includes('hari ini') ? '#1a7a4a' : '#666' }}>
            {product.freshness.includes('hari ini') ? '✅' : '🕐'} {product.freshness}
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div style={{ background: 'white', borderRadius: '24px 24px 0 0', marginTop: '-20px', padding: '24px 20px', boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
              <span style={{ background: '#e8f7ef', color: '#1a7a4a', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px' }}>{product.category}</span>
              <span style={{ background: '#fff3e8', color: '#f5832a', fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px' }}>📍 {product.location}</span>
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#1a1a2e', marginBottom: '4px', fontFamily: 'Playfair Display' }}>{product.name}</h1>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ color: '#f5832a', fontWeight: 700 }}>⭐ {product.rating}</span>
              <span style={{ color: '#a0aec0', fontSize: '13px' }}>{product.sold} terjual</span>
              <span style={{ color: '#a0aec0', fontSize: '13px' }}>📦 {product.stock} tersisa</span>
            </div>
          </div>
        </div>

        {/* Price */}
        <div style={{ background: '#f8fffe', borderRadius: '16px', padding: '16px', marginBottom: '20px', border: '1px solid #e8f7ef' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline' }}>
            <span style={{ fontSize: '26px', fontWeight: 800, color: '#1a7a4a' }}>{product.price}</span>
            <span style={{ fontSize: '16px', color: '#a0aec0', textDecoration: 'line-through' }}>{product.originalPrice}</span>
          </div>
          <p style={{ fontSize: '12px', color: '#1a7a4a', fontWeight: 600, marginTop: '4px' }}>💚 Hemat langsung beli dari petani!</p>
        </div>

        {/* Farmer Info */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px', background: '#faf8f3', borderRadius: '14px', marginBottom: '20px' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #1a7a4a, #25a862)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>👨‍🌾</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: '14px', color: '#1a1a2e' }}>{product.farmer.split('·')[0].trim()}</p>
            <p style={{ color: '#a0aec0', fontSize: '12px' }}>📍 {product.farmer.split('·')[1]?.trim()}</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <span style={{ background: '#e8f7ef', color: '#1a7a4a', fontSize: '10px', fontWeight: 600, padding: '2px 8px', borderRadius: '8px' }}>✅ Terverifikasi</span>
              <span style={{ background: '#fff3e8', color: '#f5832a', fontSize: '10px', fontWeight: 600, padding: '2px 8px', borderRadius: '8px' }}>⭐ 4.9/5</span>
            </div>
          </div>
          <button style={{ padding: '8px 14px', background: 'white', border: '1.5px solid #1a7a4a', borderRadius: '10px', color: '#1a7a4a', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans' }}>Chat</button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '0', marginBottom: '16px', background: '#f5f5f5', borderRadius: '12px', padding: '4px' }}>
          {['detail', 'ulasan', 'pengiriman'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: '8px', border: 'none', cursor: 'pointer', borderRadius: '9px', fontFamily: 'Plus Jakarta Sans',
              fontSize: '13px', fontWeight: 600, transition: 'all 0.2s', textTransform: 'capitalize',
              background: tab === t ? 'white' : 'transparent',
              color: tab === t ? '#1a7a4a' : '#a0aec0',
              boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
            }}>{t === 'detail' ? 'Detail' : t === 'ulasan' ? `Ulasan (${reviews.length})` : 'Pengiriman'}</button>
          ))}
        </div>

        {tab === 'detail' && (
          <div style={{ animation: 'fadeIn 0.2s ease' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
              {[
                { label: 'Berat Min. Order', value: '1 kg' },
                { label: 'Jenis Panen', value: 'Organik' },
                { label: 'Metode Tanam', value: 'Konvensional' },
                { label: 'Tanpa Pestisida', value: '✅ Ya' },
              ].map((info, i) => (
                <div key={i} style={{ padding: '12px', background: '#faf8f3', borderRadius: '12px' }}>
                  <p style={{ fontSize: '11px', color: '#a0aec0', marginBottom: '4px' }}>{info.label}</p>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e' }}>{info.value}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '13px', color: '#4a5568', lineHeight: 1.7 }}>
              {product.name} segar dipanen langsung dari kebun {product.farmer.split('·')[1]?.trim()}. Tanpa bahan pengawet, langsung dikirim ke tangan Anda dalam waktu 2-4 jam setelah pemesanan. Garansi segar atau uang kembali!
            </p>
          </div>
        )}

        {tab === 'ulasan' && (
          <div style={{ animation: 'fadeIn 0.2s ease' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px', padding: '16px', background: '#faf8f3', borderRadius: '14px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '36px', fontWeight: 800, color: '#1a1a2e', lineHeight: 1 }}>{product.rating}</div>
                <div style={{ color: '#f5832a', fontSize: '16px', marginTop: '4px' }}>⭐⭐⭐⭐⭐</div>
                <div style={{ fontSize: '11px', color: '#a0aec0', marginTop: '2px' }}>{product.sold} ulasan</div>
              </div>
              <div style={{ flex: 1 }}>
                {[5,4,3,2,1].map(star => (
                  <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '11px', color: '#666', width: '8px' }}>{star}</span>
                    <div style={{ flex: 1, height: '6px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: '#f5832a', borderRadius: '3px', width: star === 5 ? '80%' : star === 4 ? '15%' : '5%' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {reviews.map((r, i) => (
              <div key={i} style={{ padding: '14px', background: 'white', borderRadius: '14px', marginBottom: '10px', border: '1px solid #f0f0f0' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ fontSize: '28px' }}>{r.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontWeight: 700, fontSize: '13px' }}>{r.name}</p>
                      <span style={{ fontSize: '11px', color: '#a0aec0' }}>{r.time}</span>
                    </div>
                    <div style={{ color: '#f5832a', fontSize: '12px', marginBottom: '4px' }}>{'⭐'.repeat(r.rating)}</div>
                    <p style={{ fontSize: '13px', color: '#4a5568', lineHeight: 1.6 }}>{r.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'pengiriman' && (
          <div style={{ animation: 'fadeIn 0.2s ease' }}>
            {[
              { emoji: '🚚', title: 'Kurir Lokal Express', desc: 'Diantar dalam 2-4 jam oleh kurir lokal terverifikasi', price: 'Rp 8.000', tag: 'TERPOPULER' },
              { emoji: '🛵', title: 'Same Day Delivery', desc: 'Diantar hari ini sebelum jam 18.00', price: 'Rp 12.000', tag: '' },
              { emoji: '📅', title: 'Jadwal Sendiri', desc: 'Atur waktu pengiriman sesuai kebutuhan Anda', price: 'Rp 5.000', tag: 'TERMURAH' },
            ].map((opt, i) => (
              <div key={i} style={{ padding: '14px', background: i === 0 ? '#f0fff8' : 'white', borderRadius: '14px', marginBottom: '10px', border: `1.5px solid ${i === 0 ? '#25a862' : '#f0f0f0'}`, display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '28px' }}>{opt.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '3px' }}>
                    <p style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e' }}>{opt.title}</p>
                    {opt.tag && <span style={{ background: '#1a7a4a', color: 'white', fontSize: '9px', fontWeight: 700, padding: '2px 6px', borderRadius: '6px' }}>{opt.tag}</span>}
                  </div>
                  <p style={{ fontSize: '12px', color: '#a0aec0' }}>{opt.desc}</p>
                </div>
                <p style={{ fontSize: '13px', fontWeight: 700, color: '#1a7a4a', whiteSpace: 'nowrap' }}>{opt.price}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Action */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '430px', background: 'white', padding: '16px 20px 28px', borderTop: '1px solid #f0f0f0', zIndex: 50, display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden' }}>
          <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: '38px', height: '38px', border: 'none', background: '#faf8f3', cursor: 'pointer', fontSize: '18px', color: '#4a5568' }}>-</button>
          <span style={{ width: '36px', textAlign: 'center', fontSize: '15px', fontWeight: 700 }}>{qty}</span>
          <button onClick={() => setQty(qty + 1)} style={{ width: '38px', height: '38px', border: 'none', background: '#faf8f3', cursor: 'pointer', fontSize: '18px', color: '#4a5568' }}>+</button>
        </div>
        <button onClick={handleAdd} style={{
          flex: 1, padding: '13px', borderRadius: '14px', border: 'none', cursor: 'pointer',
          background: added ? '#e8f7ef' : 'linear-gradient(135deg, #25a862, #1a7a4a)',
          color: added ? '#1a7a4a' : 'white', fontSize: '15px', fontWeight: 700,
          fontFamily: 'Plus Jakarta Sans', boxShadow: added ? 'none' : '0 4px 15px rgba(26,122,74,0.35)',
          transition: 'all 0.3s ease',
        }}>
          {added ? '✅ Ditambahkan!' : `🛒 Tambah ke Keranjang`}
        </button>
      </div>
    </div>
  );
}
