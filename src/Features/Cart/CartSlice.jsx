
import { createSlice } from "@reduxjs/toolkit";

let cartData = JSON.parse(localStorage.getItem("cart")) || [];

const cartSlice = createSlice({
  name: "cart",
  initialState: cartData,

  reducers: {
    ADDTOCART: (state, action) => {
      let item = action.payload;
      let existingItem = state.find(cartItem => cartItem.id === item.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...item, quantity: 1 }); 
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },

    REMOVEFROMCART: (state, action) => {
      let id = action.payload;
      let updatedCart = state.filter(item => item.id !== id);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return updatedCart; 
    },

    INC: (state, action) => {
      let id = action.payload;
      let existingItem = state.find(item => item.id === id);
      if (existingItem) existingItem.quantity += 1;
      localStorage.setItem("cart", JSON.stringify(state));
    },

    DEC: (state, action) => {
      let id = action.payload;
      let existingItem = state.find(item => item.id === id);
      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      }
      localStorage.setItem("cart", JSON.stringify(state));
    },
  },
});

export const { ADDTOCART, REMOVEFROMCART, INC, DEC } = cartSlice.actions;
export default cartSlice.reducer;
