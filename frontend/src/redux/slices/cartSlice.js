//store cart items
//track restaurant info
//handle loading errors
//update cart when user adds or removes items
//store delivery deatils

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [], // Array of cart items
  restaurant: {}, // Restaurant info
  loading: false, // Loading state
  error: null, // Error message
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    cartRequest: (state) => {
      state.loading = true;
    },
    cartSuccess: (state, action) => {
      state.loading = false;
      state.cartItems = action.payload.cartItems;
      state.restaurant = action.payload.restaurant;
    },
    cartFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateCartSuccess: (state, action) => {
      state.cartItems = action.payload.items;
      state.restaurant = action.payload.restaurant;
    },
    removeCartSuccess: (state, action) => {
      state.cartItems = action.payload.cartItems;
      state.restaurant = action.payload.restaurant;
    },
    clearCart: (state) => {
      state.cartItems = [];
    },
    clearErrors: (state) => {
      state.error = null;
    },
    saveDeliveryInfo: (state, action) => {
      state.deliveryInfo = action.payload;
    },
  },
});

export const {
  cartRequest,
  cartSuccess,
  cartFail,
  updateCartSuccess,
  removeCartSuccess,
  clearCart,
  clearErrors,
  saveDeliveryInfo,
} = cartSlice.actions;

export default cartSlice.reducer;
