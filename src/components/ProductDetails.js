// components/ProductDetails.js
import React, { useEffect, useState } from "react";
import "./ProductDetails.css";

export default function ProductDetails() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch all products initially
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts)
      .catch((err) => console.error("Error:", err));
  }, []);

  // Fetch details when a product is clicked
  const fetchProductDetails = async (id) => {
    setLoading(true);
    try {
      let res = await fetch(`https://fakestoreapi.com/products/${id}`);
      let data = await res.json();
      setSelectedProduct(data);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-container">
      <div className="product-list">
        <h2>🛒 Products</h2>
        <ul>
          {products.slice(0, 8).map((p) => (
            <li key={p.id} onClick={() => fetchProductDetails(p.id)}>
              {p.title} - ₹ {p.price}
            </li>
          ))}
        </ul>
      </div>

      <div className="product-details">
        {loading && <p>Loading product details...</p>}
        {selectedProduct ? (
          <>
            <h2>{selectedProduct.title}</h2>
            <img src={selectedProduct.image} alt={selectedProduct.title} />
            <p>Price: ₹ {selectedProduct.price}</p>
            <p>{selectedProduct.description}</p>
            <p>
              ⭐ {selectedProduct.rating?.rate} ({selectedProduct.rating?.count} reviews)
            </p>
          </>
        ) : (
          <p>Click on a product to see details</p>
        )}
      </div>
    </div>
  );
}
