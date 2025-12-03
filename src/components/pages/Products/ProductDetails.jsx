import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:5000/products?id=${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(Array.isArray(data) ? data : [data]);
      });
  }, [id]);

  return (
    <div>
      <h1>ProductDetails:</h1>

      {product.map((ele) => (
        <div 
          key={ele.id}
          className="card text-center shadow-sm border-0 h-100"
          style={{backgroundColor:"#088178"}}
        >
          <img
            src={ele.img}
            alt=""
            className="mx-auto d-block"
            style={{
              width: "700px",
              height: "500px",
              objectFit: "contain"
            }}
          />

          <div className="card-body">
            <h5 className="card-title">{ele.name}</h5>
            <p className="card-text text-muted">{ele.description}</p>
            <p className="fw-bold text-danger mt-2">{ele.price}EUR</p>
          </div>
        </div>
      ))}
    </div>
  );
}
