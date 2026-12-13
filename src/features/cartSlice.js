import { createSlice, createSelector } from "@reduxjs/toolkit";
import { phones } from "../productData.js";

export const maxQuantity = 99;
// Only IDs and quantities survive a reload. Prices always come from the catalogue.
export function restore(value) {
  const result = {};
  for (const { id } of phones) {
    const n = value?.[id];
    if (Number.isInteger(n) && n > 0 && n <= maxQuantity) result[id] = n;
  }
  return result;
}
const cart = createSlice({
  name: "cart",
  initialState: {},
  reducers: {
    add(state, { payload: id }) {
      if (phones.some((item) => item.id === id))
        state[id] = Math.min(maxQuantity, (state[id] || 0) + 1);
    },
    subtract(state, { payload: id }) {
      if (state[id] > 1) state[id]--;
    },
    remove(state, { payload: id }) {
      delete state[id];
    },
    clear() {
      return {};
    },
  },
});
export const { add, subtract, remove, clear } = cart.actions;
export const summary = createSelector(
  (state) => state.cart,
  (cart) => {
    const items = phones
      .filter((p) => cart[p.id])
      .map((p) => ({ ...p, quantity: cart[p.id] }));
    return {
      items,
      count: items.reduce((n, p) => n + p.quantity, 0),
      total: items.reduce((n, p) => n + p.quantity * p.price, 0),
    };
  },
);
export default cart.reducer;
