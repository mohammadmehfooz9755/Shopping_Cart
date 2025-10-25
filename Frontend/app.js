// src/App.js
import React from 'react';
import ProductList from './productList';
import ShoppingCart from './shoppingCart';

function App() {
  return (
    <div style={styles.appContainer}>
      <ShoppingCart />
      <hr style={{margin: '20px 0'}}/>
      <ProductList />
    </div>
  );
}

// Basic styles for visualization
const styles = {
    appContainer: {
        fontFamily: 'Arial, sans-serif',
        padding: '20px',
        maxWidth: '900px',
        margin: '0 auto',
        backgroundColor: '#f9f9f9'
    },
    // Styles for ProductList
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px'
    },
    card: {
        border: '1px solid #ddd',
        padding: '15px',
        borderRadius: '8px',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
    },
    addButton: {
        padding: '8px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    },
    // Styles for ShoppingCart
    cartContainer: {
        border: '2px solid #28a745',
        padding: '20px',
        borderRadius: '10px',
        backgroundColor: '#e6ffed'
    },
    itemList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },
    cartItem: {
        display: 'grid',
        gridTemplateColumns: '3fr 1fr 2fr 1fr', // Name, Price, Controls, Remove
        alignItems: 'center',
        padding: '10px',
        borderBottom: '1px dotted #ccc'
    },
    quantityControls: {
        display: 'flex',
        gap: '5px',
        alignItems: 'center'
    },
    removeButton: {
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        padding: '5px',
        cursor: 'pointer'
    },
    total: {
        textAlign: 'right',
        marginTop: '15px',
        borderTop: '2px solid #28a745',
        paddingTop: '10px'
    }
};

export default App;