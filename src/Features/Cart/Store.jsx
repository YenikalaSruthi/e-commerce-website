
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";

// Load cart from localStorage
const loadCart = () => {
  try {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
  } catch (e) {
    console.error("Could not load cart:", e);
    return [];
  }
};

// Save cart to localStorage
const saveCart = (state) => {
  try {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  } catch (e) {
    console.error("Could not save cart:", e);
  }
};

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: {
    cart: loadCart(), // set initial cart state from localStorage
  },
});

// Subscribe to store updates and save cart
store.subscribe(() => {
  saveCart(store.getState());
});

export default store;
