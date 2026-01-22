import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/api";

function App() {
  const [products, setProducts] = useState([]);
  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      if (data.success) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: parseInt(quantity) }),
      });

      const data = await response.json();

      if (data.success) {
        setMessageType("success");
        setMessage(
          `✓ ${data.message}\nOrder ID: ${data.data.id}\nRemaining Stock: ${data.data.remainingStock}`
        );
        setProductId("");
        setQuantity("");
        fetchProducts();
      } else {
        setMessageType("error");
        setMessage(`✗ ${data.message}`);
      }
    } catch (error) {
      setMessageType("error");
      setMessage(`✗ ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Inventory Allocation System</h1>
        <p className="subtitle">Place Order - React Frontend</p>

        <div className="info-box">
          <h3>Available Products:</h3>
          <ul>
            {products.map((product) => (
              <li key={product._id}>
                {product.name} - Stock: {product.stock}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-group">
            <label htmlFor="productId">Select Product:</label>
            <select
              id="productId"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            >
              <option value="">-- Choose a product --</option>
              {products.map((product) => (
                <option key={product._id} value={product._id}>
                  {product.name} (Stock: {product.stock})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity:</label>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
              min="1"
              placeholder="Enter quantity"
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Processing..." : "Place Order"}
          </button>
        </form>

        {message && (
          <div className={`message ${messageType}`}>
            <pre>{message}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
