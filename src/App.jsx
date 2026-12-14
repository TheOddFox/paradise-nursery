import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./CartSlice";
import ProductList, { Navbar } from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";
import "./App.css";

export default function App() {
  const [page, setPage] = useState(location.hash);
  useEffect(() => {
    function navigate() {
      setPage(location.hash);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  return (
    <>
      <Navbar page={page} />
      {page === "#plants" ? (
        <ProductList />
      ) : page === "#cart" ? (
        <CartItem />
      ) : (
        <main className="hero">
          <div>
            <small>Indoor plant shop</small>
            <h1>
              Paradise
              <br />
              <i>Nursery</i>
            </h1>
            <AboutUs />
            <a className="primary" href="#plants">
              Get Started <span aria-hidden="true">⟶</span>
            </a>
          </div>
        </main>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
