import { createSlice } from "@reduxjs/toolkit";

const readCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("auraCart") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const calculateTotals = (cart) => ({
  totalAmount: cart.reduce((sum, item) => sum + item.amount, 0),
  totalPrice: Number(cart.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2)),
});

const initialCart = readCart();
const initialTotals = calculateTotals(initialCart);

export const cartSlice = createSlice({
  name: "cart",
  initialState: { cart: initialCart, ...initialTotals },
  reducers: {
    addToCart(state, action) {
      const item = action.payload;
      const quantity = Math.max(1, Number(item.amount) || 1);
      const existing = state.cart.find((product) =>
        product.id === item.id && product.size === item.size && product.color === item.color
      );

      if (existing) {
        existing.amount += quantity;
        existing.totalPrice = Number((existing.amount * existing.price).toFixed(2));
      } else {
        state.cart.push({
          id: item.id, name: item.name, img: item.img, text: item.text,
          size: item.size, color: item.color, price: Number(item.price),
          amount: quantity, totalPrice: Number((Number(item.price) * quantity).toFixed(2)),
        });
      }

      Object.assign(state, calculateTotals(state.cart));
    },
    removeFromCart(state, action) {
      const item = action.payload;
      const existing = state.cart.find((product) =>
        product.id === item.id && product.size === item.size && product.color === item.color
      );
      if (!existing) return;

      if (existing.amount <= 1) {
        state.cart = state.cart.filter((product) => product !== existing);
      } else {
        existing.amount -= 1;
        existing.totalPrice = Number((existing.amount * existing.price).toFixed(2));
      }

      Object.assign(state, calculateTotals(state.cart));
    },
    clearCart(state) {
      state.cart = [];
      state.totalAmount = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
