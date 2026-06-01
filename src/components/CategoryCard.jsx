import React from "react";

function CategoryCard({ image, title }) {
  return (
    <div className="col-md-3">

      <div className="card category-card shadow border-0">

        <img
          src={image}
          className="card-img-top"
          alt={title}
        />

        <div className="card-body text-center">

          <h5>{title}</h5>

        </div>

      </div>

    </div>
  );
}

export default CategoryCard;