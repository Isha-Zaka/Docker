import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");

        if (!response.ok) {
          throw new Error("Could not load products");
        }

        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <main className="container">
      <h1>Product Store</h1>
      <p>React frontend connected to a Node.js backend.</p>

      {loading && <p>Loading products...</p>}

      {error && <p className="error">{error}</p>}

      <div className="products">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <h2>{product.name}</h2>
            <p>{product.category}</p>
            <strong>${product.price}</strong>
          </article>
        ))}
      </div>
    </main>
  );
}

export default App;