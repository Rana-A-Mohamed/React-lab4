import React from 'react';
import { LayoutGrid, Smartphone, Watch, Shirt, ShoppingBag } from 'lucide-react';

const CategorySidebar = ({ categories, selectedCategory, onSelectCategory }) => {
  const getIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'all': return <LayoutGrid size={20} />;
      case 'electronics': return <Smartphone size={20} />;
      case 'jewelry': return <Watch size={20} />;
      case "men's clothing": return <Shirt size={20} />;
      case "women's clothing": return <ShoppingBag size={20} />;
      default: return <ShoppingBag size={20} />;
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-title">
        <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '10px' }}>
             <LayoutGrid size={24} color="white" />
        </div>
        <span>Store Catalog</span>
      </div>

      <ul className="category-list">
        <li 
          className={`category-item ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => onSelectCategory('all')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {getIcon('all')}
            <span>All Products</span>
          </div>
        </li>

        {categories.map((category) => (
          <li 
            key={category}
            className={`category-item ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {getIcon(category)}
              <span style={{ textTransform: 'capitalize' }}>{category}</span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default CategorySidebar;
