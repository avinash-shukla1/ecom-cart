import { createRoot } from "react-dom/client";
import { Provider, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { ShoppingBag, Smartphone } from "lucide-react";
import { store } from "./app/store";
import { summary } from "./features/cartSlice";
import Shop from "./components/Shop";
import Cart from "./components/Cart";
import "@fontsource-variable/dm-sans";
import "./index.css";
function App() {
  const { count } = useSelector(summary);
  return (
    <>
      <header>
        <nav>
          <Link className="logo" to="/">
            <Smartphone size={26} strokeWidth={2.6} />
            pocket.
          </Link>
          <Link className="bag" to="/cart">
            <ShoppingBag size={18} />
            Cart <b aria-live="polite">{count}</b>
          </Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </Provider>,
);
