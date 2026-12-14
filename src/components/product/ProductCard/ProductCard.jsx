// src/components/product/ProductCard/ProductCard.jsx
//
// A small, clean product tile: photo, title, then size and price on one line.
// Sold items get a "Sold" badge and a dimmed photo.

import { Link } from "react-router-dom";
import "./ProductCard.css";

function ProductCard({ product }) {
  const isSold = product.status === "sold";

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card-imagebox">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className={`product-card-image ${isSold ? "is-sold" : ""}`}
          loading="lazy"
        />
        {isSold && <span className="product-card-badge">Sold</span>}
      </div>
      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-meta">
          <span className="product-card-price">₹{product.price}</span>
          <span className="product-card-size">{product.size}</span>
        </p>
      </div>
    </Link>
  );
}

export default ProductCard;