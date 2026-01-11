import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({product}) {
  return (
    <div className="col-md-3 mb-4">
      <div className="card productCard h-100 text-white">
        <img
          className="card-img-top p-3"
          src={product.image}
          alt="Title"
          style={{ objectFit: "contain", height: '200px' }}
        />
        <div className="card-body">
          <h4 className="card-title" style={{height : "200px"}}>{product.title}</h4>
          <h5 className="card-text text-center fw-bold" style={{color: "gold"}}>${product.price}</h5>
          <Link className="btn btn-outline-primary w-100" to={`/ProductDetails/${product.id}`}>View Details</Link>
        </div>
      </div>
    </div>
  );
}
