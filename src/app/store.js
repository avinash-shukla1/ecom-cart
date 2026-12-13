import { configureStore } from "@reduxjs/toolkit";
import cart, { restore } from "../features/cartSlice.js";
const key = "pocket.cart.v1";
function load() {
  try {
    return restore(JSON.parse(localStorage.getItem(key)));
  } catch {
    return {};
  }
}
export const store = configureStore({
  reducer: { cart },
  preloadedState: { cart: load() },
});
store.subscribe(() => {
  try {
    localStorage.setItem(key, JSON.stringify(store.getState().cart));
  } catch {
    // Shopping remains available when storage is disabled.
  }
});
