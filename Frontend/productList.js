// src/ProductList.js
import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './cartSlice';
import { mockProducts } from './mockData'; // Assuming mockData is defined or imported

function ProductList() {
  const dispatch = useDispatch();

  const handleAddItem = (product) => {
    // Dispatch the addItem action with the product payload
    dispatch(addItem(product)); 
  };

  return (
    <div>
      <h2>Available Products</h2>
      <div style={styles.grid}>
        {mockProducts.map((product) => (
          <div key={product.id} style={styles.card}>
            <h4>{product.name}</h4>
            <p>${product.price.toFixed(2)}</p>
            <button 
              style={styles.addButton}
              onClick={() => handleAddItem(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
// Exporting styles at the end for clean code