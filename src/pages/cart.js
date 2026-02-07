import React from "react";
import { useNavigate } from "react-router-dom";
import "./cart.css";

function Cart({ cartItems, setCartItems }) {
  const navigate = useNavigate();

                   {/*inc & dec buttons*/}
  const increase = (id) => {
    setCartItems(
      cartItems.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };
  const decrease = (id) => {
    setCartItems(
      cartItems
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0) 
    );
  };
              {/*static price*/}
  const SHIPPING_COST = 20;
               {/*total price*/}
  const subTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalWithShipping = subTotal + SHIPPING_COST;

  return (
    <div className="Cart container">
      <h3 className="text-center">Your Purchases</h3>
      <hr />

      <div className="row">
                {/* left side*/}
        <div className="col-md-8">
          {cartItems.length === 0 && (
            <p>Your cart is empty</p>
          )}

          {cartItems.map(item => (
            <div
              key={item.id}
              className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-3" 
            >
              <div className="d-flex align-items-center gap-3">
                <img className="cart-img" src={item.image} alt={item.name} width="140" height="110" />
                <div>
                  <h5 className="cart-item-name">{item.name}</h5>
                  <div className="btns-inc-dec">
                    <button className="btn-dec" onClick={() => decrease(item.id)}>-</button>
                    <span className="mx-4 fw-bold  item-quantity">{item.quantity}</span>
                    <button className="btn-inc" onClick={() => increase(item.id)}>+</button>
                  </div>
                </div>
              </div>

              <strong>{item.price * item.quantity} EGP</strong>
            </div>
          ))}
        </div>

        {/* right side & total*/}
        <div className="col-md-4">
          <div className="border p-3 rounded total-price">
            <h5>Order Summary</h5>
            <hr />

            <div className="d-flex">
              <span>Subtotal</span>
              <span className="ms-auto">{subTotal} EGP</span>
            </div>

            <div className="d-flex">
              <span>Shipping</span>
              <span className="ms-auto">{SHIPPING_COST} EGP</span>
            </div>
            <hr />

            <div className="d-flex fw-bold">
              <span>Total</span>
              <span className="ms-auto">{totalWithShipping} EGP</span>
            </div>

            <button className="btn btn-dark w-100 mt-3"> Checkout </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
