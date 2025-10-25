// src/store.js
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    // Key 'cart' will define how the state is accessed: state.cart
    cart: cartReducer, 
  },
  // Redux Toolkit automatically sets up the DevTools extension
});