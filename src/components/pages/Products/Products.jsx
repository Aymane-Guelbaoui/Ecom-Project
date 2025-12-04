import React, { useState, useEffect } from "react";
import "./Products.css"
import CardProduct from "./CardProduct";

export default function Products() {
  const [products, setProducts] = useState([]);

  
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Loading error...", err));
  }, []);

  return (
    <div className="container">
      <h2 className="text-center mb-4 mt-5">Our Products</h2>
      <div className="row ">
        {products.length > 0 ? (
          products.map((product) => (
            <CardProduct
              key={product.id}
              id={product.id}
              CardTitle={product.name}
              CardText={product.description}
              imgSrc={product.img}
              prix={product.prix}
            />
          ))
        ) : (
          <p className="text-center text-muted">No products available...</p>
        )}
      </div>
    </div>
  );
}
