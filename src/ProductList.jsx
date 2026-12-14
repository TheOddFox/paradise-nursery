import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, countPlants } from "./CartSlice";

const groups = [
  [
    "Easy Care",
    [
      ["Snake Plant", 18],
      ["ZZ Plant", 24],
      ["Golden Pothos", 16],
      ["Spider Plant", 14],
      ["Jade Plant", 17],
      ["Aloe Vera", 15],
    ],
  ],
  [
    "Tropical",
    [
      ["Monstera", 38],
      ["Fiddle Leaf Fig", 45],
      ["Rubber Tree", 32],
      ["Bird of Paradise", 49],
      ["Areca Palm", 35],
      ["Elephant Ear", 29],
    ],
  ],
  [
    "Flowering",
    [
      ["Peace Lily", 22],
      ["Anthurium", 26],
      ["Moth Orchid", 34],
      ["African Violet", 13],
      ["Kalanchoe", 16],
      ["Begonia", 19],
    ],
  ],
].map(([category, plants], group) => ({
  category,
  plants: plants.map(([name, price], index) => {
    const id = group * 6 + index;
    return { id, name, price, image: "./plant" + id + ".webp" };
  }),
}));
export const money = (value) => "$" + value.toFixed(2);

export function Navbar({ page }) {
  const count = useSelector(countPlants);
  return (
    <header>
      <a className="brand" href="#home">
        <svg
          viewBox="0 0 40 40"
          width="38"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19 36C18 23 3 27 3 10Q19 11 19 26Q19 7 37 3Q37 21 24 24L31 11Q21 23 21 36Z" />
        </svg>
        Paradise Nursery
      </a>
      <nav>
        {["Home", "Plants", "Cart"].map((label) => {
          const hash = "#" + label.toLowerCase();
          return (
            <a
              key={label}
              href={hash}
              aria-current={(page || "#home") === hash ? "page" : undefined}
            >
              {label === "Cart" && (
                <svg
                  width="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d="M1 3h3l3 13h13l2-10H5" />
                  <circle cx="9" cy="20" r="1.3" />
                  <circle cx="19" cy="20" r="1.3" />
                </svg>
              )}
              {label}
              {label === "Cart" && <b aria-live="polite">{count}</b>}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

export default function ProductList() {
  const cart = useSelector((s) => s.cart),
    dispatch = useDispatch();
  const [filter, setFilter] = useState("All plants");
  return (
    <main className="wrap">
      <small>Paradise Nursery</small>
      <h1>Our plants</h1>
      <div className="filters">
        {["All plants", ...groups.map((g) => g.category)].map((label) => (
          <button
            key={label}
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
          >
            {label}
          </button>
        ))}
      </div>
      {groups
        .filter((g) => filter === "All plants" || filter === g.category)
        .map(({ category, plants }) => (
          <section key={category}>
            <h2>{category}</h2>
            <div className="grid">
              {plants.map((p) => (
                <article key={p.id}>
                  <img src={p.image} alt={p.name} />
                  <div className="row">
                    <h3>{p.name}</h3>
                    {money(p.price)}
                  </div>
                  <button
                    disabled={!!cart[p.id]}
                    onClick={() => dispatch(addItem(p))}
                  >
                    {cart[p.id] ? "✓ Added to Cart" : "Add to Cart"}
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
    </main>
  );
}
