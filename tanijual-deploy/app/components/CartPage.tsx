'use client';
import { useState } from 'react';

const cartItems = [
  { id: 1, name: 'Tomat Segar', farmer: 'Pak Budi · Lembang', price: 8500, unit: 'kg', qty: 2, emoji: '🍅', bg: '#fff5f5' },
  { id: 3, name: 'Bayam Hijau', farmer: 'Pak Agus · Cianjur', price: 4000, unit: 'ikat', qty: 3, emoji: '🥬', bg: '#f0fff4' },
  { id: 8, name: 'Mangga Harum Manis', farmer: 'Pak Slamet · Indramayu', price: 18000, unit: 'kg', qty: 1, emoji: '🥭', bg: '#fffcf0' },
];

export default function CartPage() {
  const [items, setItems] = useState(cartItems);
  const [checkout, setCheckout] = useState(false);
  const [done, setDone] = useState(false);

  const updateQty = (id: number, delta: number) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const ongkir = 8000;
  const total = subtotal + ongkir;

  const fmt = (n: number) => 'Rp ' + n.toLocaleString('id');

  if (done) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', padding: '24px', textAlign: 'center', animation: 'slideUp 0.4s ease' }}>
      <div style={{ fontSize: '80px', marginBottom: '20px', animation: 'float 2s ease-in-out infinite' }}>🎉</div>
      <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#1a1a2e', marginBottom: '8px', fontFamily: 'Playfair Display' }}>Pesanan Dikirim!</h2>
      <p style={{ color: '#a0aec0', fontSize: '14px', lineHeight: 1.6, marginBottom: '24px' }}>Kurir lokal sedang menuju ke kebun petani.<br/>Estimasi tiba dalam 2-4 jam.</p>
      <div style={{ background: '#e8f7ef', borderRadius: '16px', padding: '16px 24px', marginBottom: '24px', width: '100%' }}>
        <p style={{ color: '#1a7a4a', fontWeight: 700, fontSize: '14px' }}>📦 No. Pesanan: TJ-20240125-009</p>
        <p style={{ color: '#4a5568', fontSize: '12px', marginTop: '4px' }}>🚚 Kurir: Bapak Dodi (⭐4.9)</p>
      </div>
      <button onClick={() => { setDone(false); setItems(cartItems); setCheckout(false); }} style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #25a862, #1a7a4a)', color: 'white', border: 'none', borderRadius: '14px', fontFamily: 'Plus Jakarta Sans', fontSize: '15px', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 15px rgba(26,122,74,0.3)' }}>Belanja Lagi 🛒</button>
    </div>
  );

  if (checkout) return (
    <div style={{ padding: '60px 20px 100px', animation: 'slideUp 0.3s ease' }}>
      <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '20px', fontFamily: 'Playfair Display' }}>Konfirmasi Pesanan</h2>
      
      <div style={{ background: 'white', borderRadius: '16px', padding: '16px', marginBottom: '14px' }}>
        <p style={{ fontSize: '12px', color: '#a0aec0', fontWeight: 600, marginBottom: '8px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Alamat Pengiriman</p>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
          <span style={{ fontSize: '24px' }}>🏠</span>
          <div>
            <p style={{ fontWeight: 700, fontSize: '14px' }}>Andi Pratama</p>
            <p style={{ fontSize: '13px', color: '#4a5568', marginTop: '2px', lineHeight: 1.5 }}>Jl. Dipatiukur No. 112, Coblong, Bandung, Jawa Barat 40132</p>
          </div>
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: '16px', padding: '16px', marginBottom: '14px' }}>
        <p style={{ fontSize: '12px', color: '#a0aec0', fontWeight: 600, marginBottom: '10px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Item Pesanan</p>
        {items.map(item => (
          <div key={item.id} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px', paddingBottom: '10px', borderBottom: '1px solid #f5f5f5' }}>
            <div style={{ background: item.bg, borderRadius: '10px', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>{item.emoji}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '13px', fontWeight: 700 }}>{item.name}</p>
              <p style={{ fontSize: '12px', color: '#a0aec0' }}>{item.qty} {item.unit} × {fmt(item.price)}</p>
            </div>
            <p style={{ fontWeight: 700, color: '#1a7a4a', fontSize: '13px' }}>{fmt(item.price * item.qty)}</p>
          </div>
        ))}
      </div>

      <div style={{ background: 'white', borderRadius: '16px', padding: '16px', marginBottom: '14px' }}>
        <p style={{ fontSize: '12px', color: '#a0aec0', fontWeight: 600, marginBottom: '10px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Ringkasan Biaya</p>
        {[
          { label: 'Subtotal produk', val: fmt(subtotal) },
          { label: 'Ongkos kirim (Kurir Lokal)', val: fmt(ongkir) },
          { label: 'Diskon', val: '-Rp 0' },
        ].map((row, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '13px', color: '#4a5568' }}>{row.label}</span>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>{row.val}</span>
          </div>
        ))}
        <div style={{ borderTop: '2px dashed #e2e8f0', paddingTop: '10px', marginTop: '6px', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '15px', fontWeight: 800 }}>Total</span>
          <span style={{ fontSize: '15px', fontWeight: 800, color: '#1a7a4a' }}>{fmt(total)}</span>
        </div>
      </div>

      <button onClick={() => setDone(true)} style={{ width: '100%', padding: '16px', background: 'linear-gradient(135deg, #25a862, #1a7a4a)', color: 'white', border: 'none', borderRadius: '16px', fontFamily: 'Plus Jakarta Sans', fontSize: '16px', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 20px rgba(26,122,74,0.35)' }}>
        ✅ Bayar Sekarang — {fmt(total)}
      </button>
    </div>
  );

  return (
    <div style={{ padding: '60px 16px 100px', animation: 'fadeIn 0.3s ease' }}>
      <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '4px', fontFamily: 'Playfair Display' }}>Keranjang Belanja 🛒</h2>
      <p style={{ fontSize: '13px', color: '#a0aec0', marginBottom: '20px' }}>{items.length} produk dari {new Set(items.map(i => i.farmer.split('·')[0].trim())).size} petani</p>

      {items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ fontSize: '60px', marginBottom: '16px' }}>🛒</div>
          <p style={{ color: '#a0aec0', fontSize: '15px' }}>Keranjang kosong</p>
        </div>
      ) : items.map(item => (
        <div key={item.id} style={{ background: 'white', borderRadius: '16px', padding: '14px', marginBottom: '12px', display: 'flex', gap: '12px', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
          <div style={{ background: item.bg, borderRadius: '12px', width: '64px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '34px', flexShrink: 0 }}>{item.emoji}</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: '14px', marginBottom: '2px' }}>{item.name}</p>
            <p style={{ fontSize: '12px', color: '#a0aec0', marginBottom: '8px' }}>👨‍🌾 {item.farmer}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontWeight: 800, color: '#1a7a4a', fontSize: '15px' }}>{fmt(item.price * item.qty)}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid #e2e8f0', borderRadius: '10px', overflow: 'hidden' }}>
                <button onClick={() => updateQty(item.id, -1)} style={{ width: '32px', height: '30px', border: 'none', background: '#faf8f3', cursor: 'pointer', fontSize: '16px', color: '#666' }}>−</button>
                <span style={{ width: '30px', textAlign: 'center', fontSize: '14px', fontWeight: 700 }}>{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} style={{ width: '32px', height: '30px', border: 'none', background: '#faf8f3', cursor: 'pointer', fontSize: '16px', color: '#666' }}>+</button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <div style={{ background: 'white', borderRadius: '16px', padding: '16px', marginTop: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ color: '#4a5568', fontSize: '14px' }}>Subtotal</span>
            <span style={{ fontWeight: 700 }}>{fmt(subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
            <span style={{ color: '#4a5568', fontSize: '14px' }}>Ongkir</span>
            <span style={{ fontWeight: 700 }}>{fmt(ongkir)}</span>
          </div>
          <button onClick={() => setCheckout(true)} style={{ width: '100%', padding: '15px', background: 'linear-gradient(135deg, #25a862, #1a7a4a)', color: 'white', border: 'none', borderRadius: '14px', fontFamily: 'Plus Jakarta Sans', fontSize: '15px', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 15px rgba(26,122,74,0.3)' }}>
            Checkout — {fmt(total)} 🚀
          </button>
        </div>
      )}
    </div>
  );
}
