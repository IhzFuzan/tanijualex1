'use client';

const orders = [
  { id: 'TJ-001234', status: 'delivered', statusLabel: 'Terkirim', emoji: '✅', items: [{ name: 'Tomat Segar', qty: '2kg', emoji: '🍅' }, { name: 'Bayam', qty: '3 ikat', emoji: '🥬' }], total: 'Rp 29.000', date: '24 Jan 2024', farmer: 'Pak Budi & Pak Agus', rating: 5 },
  { id: 'TJ-001233', status: 'shipping', statusLabel: 'Dalam Perjalanan', emoji: '🚚', items: [{ name: 'Mangga Harum Manis', qty: '1kg', emoji: '🥭' }], total: 'Rp 26.000', date: '25 Jan 2024', farmer: 'Pak Slamet', rating: null },
  { id: 'TJ-001232', status: 'processing', statusLabel: 'Diproses Petani', emoji: '👨‍🌾', items: [{ name: 'Jeruk Medan', qty: '2kg', emoji: '🍊' }, { name: 'Pisang Ambon', qty: '2 sisir', emoji: '🍌' }], total: 'Rp 62.000', date: '25 Jan 2024', farmer: 'Bu Dewi & Pak Heru', rating: null },
];

const statusColor: Record<string, string> = {
  delivered: '#1a7a4a',
  shipping: '#f5832a',
  processing: '#3498db',
};

export default function OrdersPage() {
  return (
    <div style={{ padding: '60px 16px 100px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '4px', fontFamily: 'Playfair Display' }}>Pesanan Saya 📦</h2>
      <p style={{ fontSize: '13px', color: '#a0aec0', marginBottom: '20px' }}>{orders.length} pesanan aktif</p>

      {/* Track live order */}
      <div style={{ background: 'linear-gradient(135deg, #1a7a4a, #25a862)', borderRadius: '20px', padding: '18px', marginBottom: '20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 600 }}>PESANAN AKTIF</p>
            <h3 style={{ color: 'white', fontSize: '18px', fontWeight: 800, marginTop: '2px' }}>TJ-001233</h3>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '13px', marginTop: '4px' }}>🚚 Kurir sedang menuju lokasi Anda</p>
          </div>
          <div style={{ fontSize: '40px' }}>🥭</div>
        </div>
        <div style={{ marginTop: '16px', display: 'flex', gap: '0', position: 'relative' }}>
          {['Dipesan', 'Dipetik', 'Dikirim', 'Tiba'].map((step, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
              <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: i <= 2 ? 'white' : 'rgba(255,255,255,0.3)', margin: '0 auto 4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {i <= 2 && <span style={{ fontSize: '10px' }}>✓</span>}
              </div>
              <p style={{ color: i <= 2 ? 'white' : 'rgba(255,255,255,0.5)', fontSize: '10px', fontWeight: i <= 2 ? 700 : 400 }}>{step}</p>
              {i < 3 && <div style={{ position: 'absolute', top: '10px', left: '60%', right: '-40%', height: '2px', background: i < 2 ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)' }} />}
            </div>
          ))}
        </div>
      </div>

      {orders.map((order, idx) => (
        <div key={order.id} style={{ background: 'white', borderRadius: '16px', marginBottom: '12px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
          <div style={{ padding: '14px 14px 10px', borderBottom: '1px solid #f5f5f5' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '12px', color: '#a0aec0', fontWeight: 600 }}>{order.id}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: statusColor[order.status] + '15', padding: '3px 10px', borderRadius: '20px' }}>
                <span style={{ fontSize: '12px' }}>{order.emoji}</span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: statusColor[order.status] }}>{order.statusLabel}</span>
              </div>
            </div>
            <p style={{ fontSize: '12px', color: '#a0aec0', marginTop: '3px' }}>📅 {order.date} · 👨‍🌾 {order.farmer}</p>
          </div>
          <div style={{ padding: '10px 14px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
              {order.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '6px', alignItems: 'center', background: '#faf8f3', padding: '6px 10px', borderRadius: '10px' }}>
                  <span style={{ fontSize: '18px' }}>{item.emoji}</span>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>{item.name}</span>
                  <span style={{ fontSize: '11px', color: '#a0aec0' }}>{item.qty}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '15px', fontWeight: 800, color: '#1a7a4a' }}>{order.total}</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                {order.status === 'delivered' && !order.rating && (
                  <button style={{ padding: '7px 14px', background: '#fff3e8', border: 'none', borderRadius: '10px', color: '#f5832a', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans' }}>⭐ Beri Ulasan</button>
                )}
                {order.status === 'delivered' && (
                  <button style={{ padding: '7px 14px', background: 'linear-gradient(135deg, #25a862, #1a7a4a)', border: 'none', borderRadius: '10px', color: 'white', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans' }}>🔄 Beli Lagi</button>
                )}
                {order.status !== 'delivered' && (
                  <button style={{ padding: '7px 14px', background: '#e8f7ef', border: 'none', borderRadius: '10px', color: '#1a7a4a', fontSize: '12px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Plus Jakarta Sans' }}>📍 Lacak</button>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
