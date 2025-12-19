import { useState } from 'react';
import Navbar from './components/Layout/Navbar';
import Hero from './components/Home/Hero';
import ProductCard from './components/Shop/ProductCard';
import MockCheckout from './components/Checkout/MockCheckout';
import { products } from './data/products';

import About from './components/Home/About';

function App() {
  const [cart, setCart] = useState([]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const addToCart = (product) => {
    setCart([...cart, product]);
    // Create simple toast/feedback could go here
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredProducts = categoryFilter === 'all'
    ? products
    : products.filter(p => p.category === categoryFilter);

  // Modal with wider width for Shopify style checkout
  const Modal = ({ children }) => (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', zIndex: 2000,
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      overflowY: 'auto'
    }}>
      <div style={{
        background: 'white',
        width: '100%',
        maxWidth: '1100px',
        height: '90vh',
        borderRadius: '8px',
        overflow: 'auto',
        position: 'relative'
      }}>
        {children}
      </div>
    </div>
  );

  return (
    <div className="app">
      <Navbar cartCount={cart.length} onOpenCart={() => setIsCheckoutOpen(true)} />

      <Hero />
      <About />

      <main className="container" style={{ padding: '8rem 2rem 4rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem' }}>Curated Collection</h2>

          <div style={{ display: 'flex', gap: '1rem' }}>
            {['all', 'soaps', 'oils', 'coffee'].map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                style={{
                  padding: '8px 16px',
                  border: categoryFilter === cat ? '1px solid var(--color-primary)' : '1px solid transparent',
                  borderRadius: '20px',
                  textTransform: 'capitalize',
                  opacity: categoryFilter === cat ? 1 : 0.6
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '2.5rem'
        }}>
          {filteredProducts.map(product => (
            <div key={product.id} onClick={() => addToCart(product)}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </main>

      <footer style={{ background: 'var(--color-primary)', color: 'white', padding: '4rem 2rem', marginTop: '4rem' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: '1rem' }}>Dimple's Shop</h3>
          <p style={{ opacity: 0.7, marginBottom: '2rem' }}>Organic. Ethical. Beautiful.</p>
          <div style={{ opacity: 0.5, fontSize: '0.9rem' }}>
            &copy; 2024 Dimple's Shop. All rights reserved.
          </div>
        </div>
      </footer>

      {isCheckoutOpen && (
        <Modal>
          {cart.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <h3>Your cart is empty</h3>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="btn btn-primary"
                style={{ marginTop: '1rem' }}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <MockCheckout
              cart={cart}
              total={cartTotal}
              onClose={() => setIsCheckoutOpen(false)}
              onSuccess={() => {
                setCart([]);
                setTimeout(() => setIsCheckoutOpen(false), 2000);
              }}
            />
          )}
        </Modal>
      )}
    </div>
  );
}

export default App;
