import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; 

export default function FeaturedDetails() {
  const { id } = useParams();
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/Featured?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setFeatured(Array.isArray(data) ? data : [data]);
      })
      .catch((err) => console.error("Fetch error:", err));
  }, [id]);

  return (
    <div className="container my-4">
      <h1 className="mb-4 text-center">Featured Product Details</h1>

      {featured.map((ele) => (
        <div
          key={ele.id}
          className="card text-center shadow-sm border-0 h-100"
          style={{ backgroundColor: "#088178" }}
        >
          <img
            src={ele.img}
            alt={ele.name}
            className="mx-auto d-block"
            style={{
              width: "700px",
              height: "500px",
              objectFit: "contain",
            }}
          />

          <div className="card-body">
            <h5 className="card-title text-white">{ele.name}</h5>
            <p className="card-text text-light">{ele.description}</p>
            <p className="fw-bold text-danger mt-2">{ele.price} EUR</p>
          </div>
        </div>
      ))}
    </div>
  );
}
