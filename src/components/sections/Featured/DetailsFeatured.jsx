import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function DetailsFeatured() {
  const { id } = useParams();
  const [Featured, setFeatured] = useState([]);
  console.log(id); 
  
  useEffect(() => {
    fetch(`http://localhost:3000/Featured?id=${id}`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
      })
      .then((data) => {
        console.log(data);
        setFeatured(data);
      });
  }, [id]);

  return (
    <div>
      <h1>Featured Products</h1>
      {Featured.map((ele) => {
        return(
      <div className="card text-center shadow-sm border-0 h-100 bg-primary">
        <img
          src={ele.img}
          className="card-img-top"
        />
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title">{ele.name}</h5>
            <p className="card-text text-muted">{ele.description}</p>
            <p className="fw-bold text-danger mt-2">{ele.prix}dh</p>
          </div>
        </div>
      </div>
        )
      })}
    </div>
  );
}
