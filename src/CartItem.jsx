import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { countPlants, increase, decrease, removeItem } from "./CartSlice";
import { money } from "./ProductList";

export default function CartItem() {
  const items = Object.values(useSelector((s) => s.cart));
  const count = useSelector(countPlants),
    dispatch = useDispatch();
  const total = items.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const [notice, setNotice] = useState(false);
  return (
    <main className="wrap">
      <small>Paradise Nursery</small>
      <h1>Shopping cart</h1>
      <div className="cart">
        <div>
          {!count && <p>Your cart is empty.</p>}
          {items.map(({ id, name, image, price, quantity }) => (
            <div className="line" key={id}>
              <img src={image} alt={name} />
              <div>
                <h3>{name}</h3>
                {money(price)} each
              </div>
              <div className="step">
                <button
                  aria-label={"Decrease " + name}
                  onClick={() => dispatch(decrease(id))}
                >
                  −
                </button>
                {quantity}
                <button
                  aria-label={"Increase " + name}
                  onClick={() => dispatch(increase(id))}
                >
                  +
                </button>
              </div>
              <strong>{money(price * quantity)}</strong>
              <button
                className="delete"
                aria-label={"Delete " + name}
                onClick={() => dispatch(removeItem(id))}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
        <aside>
          <h2>Order summary</h2>
          <div className="row">
            Total plants <strong>{count}</strong>
          </div>
          <h3 className="row">
            Total cost <strong>{money(total)}</strong>
          </h3>
          <button
            className="primary"
            disabled={!count}
            onClick={() => setNotice(true)}
          >
            Checkout
          </button>
          {notice && count > 0 && <p role="status">Checkout is Coming Soon!</p>}
          <a href="#plants">Continue Shopping</a>
        </aside>
      </div>
    </main>
  );
}
