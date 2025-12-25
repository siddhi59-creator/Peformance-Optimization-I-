import { useState, useMemo, useCallback } from "react";

/* ---------- ProductList (Child Component) ---------- */
function ProductList({ products, onSelect }) {
  console.log("🔁 ProductList re-rendered");

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map(function (product) {
          return (
            <li
              key={product.id}
              style={{ cursor: "pointer" }}
              onClick={() => onSelect(product)}
            >
              {product.name} - ₹{product.price}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------- App (Parent Component) ---------- */
export default function App() {
  const [counter, setCounter] = useState(0);

  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 }
  ];

  /* ---------- useMemo ---------- */
  const totalPrice = useMemo(function () {
    console.log("💰 Total price recalculated");
    return products.reduce(function (sum, product) {
      return sum + product.price;
    }, 0);
  }, [products]);

  /* ---------- useCallback ---------- */
  const handleProductSelect = useCallback(function (product) {
    console.log("✅ Selected product:", product.name);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Total Price: ₹{totalPrice}</h1>

      <button onClick={() => setCounter(counter + 1)}>
        Counter: {counter}
      </button>

      <hr />

      <ProductList
        products={products}
        onSelect={handleProductSelect}
      />
    </div>
  );
}
