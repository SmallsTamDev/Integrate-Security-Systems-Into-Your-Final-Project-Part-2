import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  // Load cart from localStorage on mount
  useEffect(() => {
    loadCart();
  }, []);

  // Helper: load cart from localStorage
  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem("cart");
      setCartItems(savedCart ? JSON.parse(savedCart) : []);
    } catch (err) {
      console.error("Failed to parse cart from localStorage", err);
      setCartItems([]);
    }
  };

  // Save cart back to localStorage
  const saveCart = (newCart) => {
    setCartItems(newCart);
    try {
      localStorage.setItem("cart", JSON.stringify(newCart));
    } catch (err) {
      console.error("Failed to save cart to localStorage", err);
    }
  };

  // Remove item by id
  const handleRemove = (id) => {
    const newCart = cartItems.filter((item) => item.id !== id);
    saveCart(newCart);
  };

  // Adjust quantity by delta (+1 or -1)
  const handleQuantityChange = (id, delta) => {
    const newCart = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + delta) }
        : item
    );
    saveCart(newCart);
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Navigate to checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty. Add items before checking out.");
      return;
    }
    navigate("/checkout"); // assumes CreditCard route exists
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-grid">
            {cartItems.map((item) => (
              <div className="cart-card" key={item.id}>
                <img
                  src={
                    item.poster_path
                      ? `https://image.tmdb.org/t/p/w200${item.poster_path}`
                      : "/no-image.jpg"
                  }
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/no-image.jpg";
                  }}
                  alt={item.title}
                  className="cart-poster"
                />
                <div className="cart-details">
                  <h4>{item.title}</h4>
                  <p>Price: ${item.price.toFixed(2)}</p>

                  <div className="quantity-controls">
                    <button
                      onClick={() => handleQuantityChange(item.id, -1)}
                      className="qty-btn"
                    >
                      -
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.id, 1)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="remove-btn"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total: ${totalPrice.toFixed(2)}</h3>
            <button
              onClick={handleCheckout}
              className="checkout-btn"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;