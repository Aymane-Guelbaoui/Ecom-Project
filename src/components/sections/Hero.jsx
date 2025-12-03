import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h4>Trade</h4>
        <h2>Super</h2>
        <h1>On all products</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

        <Link to="/products" className="btn btn-lg ">
          Shop Now
        </Link>
      </div>
    </section>
  );
}
