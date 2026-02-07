import React, { useState, useEffect } from "react";
import productsData from "../components/productsData.js";
import ProductCard from "../components/ProductsCard.js"; 
import Rights from "../components/rights.js";
import "./ProductsPage.css";

function ProductsPage({ onAddToCart }) { 
  const [activeTab, setActiveTab] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null); 

  useEffect(() => {
    setShowAll(false);
  }, [activeTab]);

  const filteredProducts =
    activeTab === "All"
      ? productsData
      : productsData.filter(
          (item) => item.category.toLowerCase() === activeTab.toLowerCase()
        );

  const visibleProducts = showAll ? filteredProducts : filteredProducts.slice(0, 8);

  return (
    <div id="ProductsPage" style={{ paddingTop: "100px", backgroundColor: "#f9f9f9", minHeight: "100vh"}}>
      <h2 style={{ textAlign: "center", fontWeight: "bold", marginBottom: "20px"}}> Our Products</h2>
      {/* sections */}
      <div className="tabs-container">
        {["All", "Men", "Girls", "Accessories"].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

              {/* products & cards */}
      <div className="products-grid">
        {visibleProducts.map((item) => (
          <div key={item.id} className="fade-item">
            <ProductCard
              product={item}
              onAddToCart={() => onAddToCart(item)}
              onViewDetails={() => setSelectedProduct(item)} 
            />
          </div>
        ))}
      </div>

               {/*View More / Less buttons*/}
      {filteredProducts.length > 8 && (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            className="btn-view py-1 mb-3"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "View Less" : "View More"}
          </button>
        </div>
      )}

      {/* Modal from bootstrap*/}
      {selectedProduct && (
        <div className="modal fade show" style={{ display: "block" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title">{selectedProduct.category} Section</h4>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedProduct(null)}
                ></button>
              </div>

              <div className="modal-body" style={{ display: "flex", gap: "20px" }}>
                {/* pic on left*/}
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{ width: "55%", objectFit: "cover" }}
                />
                {/* text on right*/}
                <div style={{ flex: 1 }}>
                  <p style={{fontSize:"30px" ,fontWeight: "bolder", marginBottom: "5px" }}>
                    {selectedProduct.name}
                  </p>
                  <p>Price: {selectedProduct.price} EGP</p>
                  <p><i className="fa-solid fa-star mx-2" style={{color: "rgba(232, 232, 19, 1)"}}></i>{selectedProduct.evaluation}</p>
                  <p className="my-4" style={{ fontSize: "12px" }}>{selectedProduct.desc}</p>
                  <button
                    type="button"
                    className="btn btn-dark mx-1 mb-2"
                    style={{ fontSize: "11px" }}
                    onClick={() => onAddToCart(selectedProduct)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => setSelectedProduct(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      <Rights />
    </div>
  );
}

export default ProductsPage;