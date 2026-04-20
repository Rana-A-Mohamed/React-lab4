import React, { useState } from 'react';
import { Star } from 'lucide-react';

const ProductCard = ({ product }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 100;

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const renderDescription = () => {
    if (product.description.length <= maxLength) {
      return product.description;
    }

    if (isExpanded) {
      return (
        <>
          {product.description}
          <button className="show-more-btn" onClick={toggleExpand}>
            Show Less
          </button>
        </>
      );
    }

    return (
      <>
        {product.description.substring(0, maxLength)}...
        <button className="show-more-btn" onClick={toggleExpand}>
          Show More
        </button>
      </>
    );
  };

  return (
    <div className="product-card">
      <div className="card-image-container">
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className="card-badge">{product.category}</span>
      </div>
      
      <div className="card-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 className="card-title" title={product.title}>{product.title}</h3>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span className="card-price">${product.price.toFixed(2)}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: '#fbbf24' }}>
             <Star size={14} fill="#fbbf24" />
             <span>{product.rating?.rate} ({product.rating?.count})</span>
          </div>
        </div>

        <p className="card-description">
          {renderDescription()}
        </p>

      </div>
    </div>
  );
};

export default ProductCard;
