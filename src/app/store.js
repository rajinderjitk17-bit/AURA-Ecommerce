import { configureStore } from "@reduxjs/toolkit";
import slideReducer from "../features/slices/sliderSlice";
import productsReducer from "../features/slices/productsSlice";
import cartReducer from "../features/slices/cartSlice";
import authReducer from "../features/slices/authSlice";

export const store = configureStore({
  reducer: {
    slider: slideReducer,
    products: productsReducer,
    cart: cartReducer,
    user: authReducer,
  },
});

// Persist cart updates outside reducers to keep Redux reducers pure.
store.subscribe(() => {
  try {
    localStorage.setItem("auraCart", JSON.stringify(store.getState().cart.cart));
  } catch {
    // The cart remains available in memory if browser storage is unavailable.
  }
});
