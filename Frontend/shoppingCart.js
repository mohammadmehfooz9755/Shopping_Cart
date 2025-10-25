// src/ShoppingCart.js
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from './cartSlice';

function ShoppingCart() {
  // Use useSelector to pull the 'items' array from the global state.cart slice
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleQuantityChange = (id, change) => {
    dispatch(updateQuantity({ id, change }));
  };
  
  // Calculate total amount
  const cartTotal = cartItems.reduce((total, item) => 
    total + (item.price * item.quantity), 0);

  return (
    <div style={styles.cartContainer}>
      <h2>Shopping Cart ({cartItems.length} items)</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div style={styles.itemList}>
          {cartItems.map((item) => (
            <div key={item.id} style={styles.cartItem}>
              <span style={styles.itemName}>{item.name}</span>
              <span style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</span>
              
              {/* Quantity Controls */}
              <div style={styles.quantityControls}>
                <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                <span style={styles.itemQuantity}>{item.quantity}</span>
                <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
              </div>

              <button 
                style={styles.removeButton} 
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </div>
          ))}
          <h3 style={styles.total}>Total: ${cartTotal.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
}
// Exporting styles at the end for clean code