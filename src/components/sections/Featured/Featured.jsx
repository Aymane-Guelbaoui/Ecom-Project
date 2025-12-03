import React, { useState, useEffect } from "react";
import CardFeatured from "./CardFeatured";



export default function Featured() {
    const [Featured, setFeatured] = useState([]);
    
      
      useEffect(() => {
        fetch("http://localhost:3000/Featured")
          .then((res) => res.json())
          .then((data) => setFeatured(data))
          .catch((err) => console.error("Erreur de chargement :", err));
      }, []);



    return(
    <div className="container">
      <h2 className="text-center mb-4">Featured Products</h2>
      <div className="row ">
        {Featured.length > 0 ? (
          Featured.map((Featured) => (
            <CardFeatured
              key={Featured.id}
              id={Featured.id}
              CardTitle={Featured.name}
              CardText={Featured.description}
              imgSrc={Featured.img}
              prix={Featured.prix}
            />
          ))
        ) : (
          <p className="text-center text-muted">No products availble...</p>
        )}
      </div>
    </div>
    )
}