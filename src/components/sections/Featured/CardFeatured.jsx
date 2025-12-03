import React from "react";
import "./CardFeatured.css"
import { useNavigate } from "react-router";

const CardFeatured = ({ CardTitle, CardText, imgSrc, Price, id }) => {
  const navigate = useNavigate()

  const handleBtnClick = (id) => {
    navigate(`/Featured/${id}`) ;
  }
  
  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3">
      <div className="card text-center shadow-lg border-1 h-100">
        <img
          src={imgSrc}
          className="card-img-top"
          alt={CardTitle || "Featured"}
        />
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title">{CardTitle}</h5>
            <p className="card-text text-muted">{CardText}</p>
            <p className="fw-bold text-danger mt-2">{Price}EUR</p>
          </div>
          <button type="button" className="btn btn-dark mt-3" onClick={() => {
            handleBtnClick(id)
          }}>
            See Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardFeatured;
