import React from "react";

function ProductCard({ image, title, price }) {
  return (
    <div className="col-md-3">

      <div className="card product-card shadow border-0 h-100">

        <img
          src={image}
          className="card-img-top"
          alt={title}
        />

        <div className="card-body text-center">

          <h5>{title}</h5>

          <p className="text-success fw-bold">
            ₹{price}
          </p>

          <button className="btn btn-dark">
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;