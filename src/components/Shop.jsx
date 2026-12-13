import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Search, Plus, Check, ArrowUpDown } from "lucide-react";
import { add, maxQuantity } from "../features/cartSlice";
import { phones, money } from "../productData";
import Phone from "./Phone";
export default function Shop() {
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState("featured");
  const dispatch = useDispatch(),
    cart = useSelector((s) => s.cart);
  const filtered = phones.filter((p) =>
    (p.title + " " + p.brand)
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  if (order !== "featured")
    filtered.sort((a, b) =>
      order === "low" ? a.price - b.price : b.price - a.price,
    );
  return (
    <>
      <div className="intro">
        <div>
          <small>THE MOBILE STORE</small>
          <h1>
            Shop phones<span>.</span>
          </h1>
        </div>
        <div className="controls">
          <label>
            <Search size={18} />
            <input
              type="search"
              aria-label="Search phones"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search phones"
            />
          </label>
          <label>
            <ArrowUpDown size={16} />
            <select
              aria-label="Sort phones"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price, low first</option>
              <option value="high">Price, high first</option>
            </select>
          </label>
        </div>
      </div>
      <section className="grid">
        {filtered.map((p) => (
          <article key={p.id}>
            <Phone product={p} />
            <h2>{p.title}</h2>
            <p>
              {p.storage} GB · {p.finish}
            </p>
            <div className="row">
              <strong>{money(p.price)}</strong>
              <button
                disabled={cart[p.id] >= maxQuantity}
                aria-label={"Add " + p.title + " to cart"}
                onClick={() => dispatch(add(p.id))}
              >
                {cart[p.id] ? (
                  <>
                    <Check size={16} />
                    {cart[p.id]} in cart
                  </>
                ) : (
                  <>
                    <Plus size={17} />
                    Add to cart
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </section>
      {!filtered.length && (
        <div className="empty">
          <h2>No phones match that search.</h2>
          <button onClick={() => setSearch("")}>Show all phones</button>
        </div>
      )}
    </>
  );
}
