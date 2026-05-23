import React, { useState, useEffect } from 'react';

function App() {
  // 1. Create a state to store our products and our cart items
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // 2. Fetch the headphones from your live Spring Boot backend
  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // 3. Function to handle clicking the "Add to Cart" button
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      {/* HEADER NAVBAR */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <h2 style={{ color: '#3b82f6', margin: 0 }}>Horizon Market</h2>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span>Shop</span>
          <span>Orders</span>
          {/* Dynamic Cart Badge Counter */}
          <button style={{ backgroundColor: '#0f172a', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '20px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Cart 🛍️ <span style={{ backgroundColor: '#ef4444', padding: '2px 8px', borderRadius: '10px', fontSize: '12px' }}>{cart.length}</span>
          </button>
        </div>
      </header>

      {/* MAIN BODY */}
      <main style={{ padding: '40px' }}>
        <h1 style={{ fontSize: '36px', color: '#0f172a', marginBottom: '8px' }}>Discover Exceptional Products</h1>
        <p style={{ color: '#64748b', marginBottom: '40px' }}>Browse through our curated seasonal collection featuring top-tier craftsmanship.</p>

        {/* PRODUCT GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
          {products.map((product) => (
            <div key={product.id} style={{ backgroundColor: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
              <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '20px' }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#0f172a' }}>{product.name}</h3>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.5', height: '42px', overflow: 'hidden' }}>{product.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                  <span style={{ fontSize: '20px', fontWeight: 'bold', color: '#0f172a' }}>${product.price}</span>
                  {/* Click event attached here */}
                  <button onClick={() => addToCart(product)} style={{ backgroundColor: '#3b82f6', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;