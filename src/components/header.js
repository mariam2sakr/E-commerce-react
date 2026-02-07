import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./header.css";

function Header({ cartCount }) {
  const location = useLocation();
                { /*go to product page*/ }
  const scrollToProducts = () => {
    const section = document.getElementById("ProductsPage");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
                     { /*go to home page*/ }
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="Header">
      <nav className="navbar navbar-expand-sm navbar-light bg-light fixed-top">
        <div className="container">
          <h2 style={{ fontWeight: "bolder" }}>
            <Link className="navbar-brand" to="/" onClick={scrollToTop}> E-Commerce </Link>
          </h2>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar" >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse  justify-content-center" id="mynavbar">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/" onClick={scrollToTop}> Home </Link>
              </li>
              <li className="nav-item"> 
                <button className="nav-link btn" onClick={scrollToProducts} style={{ border: "none", background: "none" }}> Products </button>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about"> About </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact"> Contact </Link>
              </li>
            </ul>
            <form className="d-flex">
              <Link className="btn btn-outline-dark" to="/login">
                <i className="fa-solid fa-right-to-bracket mx-1" style={{ fontSize: "12px" }}></i>
                Login
              </Link>
              <Link className="btn btn-outline-dark mx-2" to="/register">
                <i className="fa-solid fa-user-plus mx-1" style={{ fontSize: "12px" }}></i>
                Register
              </Link>
              <Link className="btn btn-outline-dark mx-2" to="/cart">
                <i className="fa-solid fa-cart-plus mx-1" style={{ fontSize: "12px" }}></i>
                Cart <span id="counter">({cartCount})</span>
              </Link>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Header;
