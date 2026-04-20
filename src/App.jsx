import React, { useState, useEffect } from 'react';
import CategorySidebar from './components/CategorySidebar';
import ProductCard from './components/ProductCard';

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const productsRes = await fetch('https://fakestoreapi.com/products');
        const productsData = await productsRes.json();
        setProducts(productsData);

        const categoriesRes = await fetch('https://fakestoreapi.com/products/categories');
        const categoriesData = await categoriesRes.json();
        setCategories(categoriesData);

        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load products. Please try again later.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  if (error) {
    return (
      <div className="loader-container" style={{ flexDirection: 'column', gap: '20px' }}>
        <p style={{ color: '#ef4444', fontSize: '1.2rem' }}>{error}</p>
        <button onClick={() => window.location.reload()} className="buy-btn" style={{ width: 'auto' }}>Retry</button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <CategorySidebar 
        categories={categories} 
        selectedCategory={selectedCategory} 
        onSelectCategory={setSelectedCategory} 
      />

      <main className="main-content">
        <header className="page-header">
          <h1>
            {selectedCategory === 'all' 
              ? 'Our Collection' 
              : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Showing {filteredProducts.length} premium products
          </p>
        </header>

        {loading ? (
          <div className="loader-container">
            <span className="loader"></span>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
