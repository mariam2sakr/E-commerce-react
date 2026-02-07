import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./register.css";

function Register() {
  const navigate = useNavigate(); 
  const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate("/login");
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow rounded-5" style={{ width: "800px" }}>
        <h3 className="text-center mb-4" style={{ fontWeight:"bold" }}>Register</h3>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col">
              <label htmlFor="first" className="form-label">First Name:</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter First Name"
                id="first"
              />
            </div>
            <div className="col">
              <label htmlFor="last" className="form-label">Last Name:</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Last Name"
                id="last"
              />
            </div>
          </div>

          <div className="mb-3 mt-3">
            <label htmlFor="email" className="form-label">Email:</label>
            <input
              type="email"
              className="form-control"
              id="email"
              placeholder="Enter email"
              name="email"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="pwd" className="form-label">Password:</label>
            <input
              type="password"
              className="form-control"
              id="pwd"
              placeholder="Enter password"
              name="pswd"
            />
          </div>

          <p style={{ fontSize: "12px" }}>
            Already Have An Account ?{" "}
            <Link to="/login">Login</Link>
          </p>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
