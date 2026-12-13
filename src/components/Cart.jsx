import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import {
  summary,
  add,
  subtract,
  remove,
  clear,
  maxQuantity,
} from "../features/cartSlice";
import { money } from "../productData";
import Phone from "./Phone";
export default function Cart() {
  const { items, count, total } = useSelector(summary);
  const dispatch = useDispatch(),
    dialog = useRef(null);
  const [ordered, setOrdered] = useState(false);
  return (
    <>
      <Link className="backlink" to="/">
        <ArrowLeft size={18} />
        Continue shopping
      </Link>
      {!count ? (
        <div className="empty">
          <h1>{ordered ? "Demo order complete" : "Your cart is empty"}</h1>
          <p>
            {ordered
              ? "No payment was taken or order sent."
              : "Pick a phone to get started."}
          </p>
          <Link className="bag" to="/">
            Shop phones
          </Link>
        </div>
      ) : (
        <>
          <h1>
            Your cart<span>.</span>
          </h1>
          <div className="basket">
            <section>
              {items.map((p) => (
                <article className="item" key={p.id}>
                  <Phone product={p} />
                  <div>
                    <h2>{p.title}</h2>
                    <p>{money(p.price)} each</p>
                    <div className="counter">
                      <button
                        aria-label={"Decrease " + p.title}
                        disabled={p.quantity === 1}
                        onClick={() => dispatch(subtract(p.id))}
                      >
                        <Minus size={16} />
                      </button>
                      {p.quantity}
                      <button
                        disabled={p.quantity === maxQuantity}
                        aria-label={"Increase " + p.title}
                        onClick={() => dispatch(add(p.id))}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                  <div>
                    <strong>{money(p.price * p.quantity)}</strong>
                    <button
                      aria-label={"Remove " + p.title}
                      onClick={() => dispatch(remove(p.id))}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </section>
            <aside>
              <h2>Order summary</h2>
              <p className="row">
                Quantity <b>{count}</b>
              </p>
              <div className="row">
                Total <strong>{money(total)}</strong>
              </div>
              <button onClick={() => dialog.current.showModal()}>
                Review demo order
              </button>
            </aside>
          </div>
          <dialog ref={dialog}>
            <h2>Confirm demo order</h2>
            <p>
              {count} {count === 1 ? "phone" : "phones"} · {money(total)}
            </p>
            <p>This clears your cart. No payment or shipment will be made.</p>
            <div className="row">
              <button onClick={() => dialog.current.close()}>Cancel</button>
              <button
                onClick={() => {
                  dialog.current.close();
                  setOrdered(true);
                  dispatch(clear());
                }}
              >
                Confirm demo
              </button>
            </div>
          </dialog>
        </>
      )}
    </>
  );
}
