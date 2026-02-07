import React from "react";
import "./ProductCard.css";
import Swal from 'sweetalert2';

function ProductCard({ product, onAddToCart, onViewDetails }) {
  
  const handleAddToCart = () => {
    onAddToCart()

               {/*message after add to cart*/}
    Swal.fire({
      title: "Added to Cart!",
      text: `${product.name} has been added successfully.`,
      icon: "success",
      confirmButtonColor: "#800020",
      draggable: true,
    });
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-img" />
      <h4 className="product-name">{product.name}</h4>
      <p className="product-price" style={{ fontSize: "15px" }}>
        {product.price} EGP
      </p>

      {/* Add to cart button*/}
      <button type="button" className="btn btn-dark mx-1 mb-2" style={{ fontSize: "11px" }} onClick={handleAddToCart} >
        Add to Cart
      </button>
      {/* view details button*/}
      <button type="button" className="btn btn-dark mx-1 mb-2" style={{ fontSize: "11px" }} onClick={onViewDetails}>
        View Details
      </button>
    </div>
  );
}

export default ProductCard;
