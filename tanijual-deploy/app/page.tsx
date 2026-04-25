'use client';
import { useState } from 'react';
import BottomNav from './components/BottomNav';
import HomePage from './components/HomePage';
import ExplorePage from './components/ExplorePage';
import CartPage from './components/CartPage';
import OrdersPage from './components/OrdersPage';
import ProfilePage from './components/ProfilePage';
import ProductDetail from './components/ProductDetail';

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
  };

  const handleBack = () => {
    setSelectedProduct(null);
  };

  if (selectedProduct) {
    return (
      <>
        <ProductDetail product={selectedProduct} onBack={handleBack} />
      </>
    );
  }

  return (
    <>
      <div style={{ overflowY: 'auto', height: '100svh', overflowX: 'hidden' }}>
        {page === 'home' && <HomePage onProductClick={handleProductClick} />}
        {page === 'explore' && <ExplorePage />}
        {page === 'cart' && <CartPage />}
        {page === 'orders' && <OrdersPage />}
        {page === 'profile' && <ProfilePage />}
      </div>
      <BottomNav active={page} onChange={setPage} />
    </>
  );
}
