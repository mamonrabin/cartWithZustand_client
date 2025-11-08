"use client";
import React, { useState } from "react";
import useCartStore from "../store/cartStore";

const AddToCart = ({ product }) => {
  const { cart, addToCart, updateQuantity } = useCartStore();

  // Find existing cart item (if already in cart)
  const cartItem = cart.find((i) => i.product._id === product._id);

  // Local quantity the user tweaks BEFORE adding to cart
  const [quantity, setQuantity] = useState(1);

  /** Add to cart with the chosen local quantity */
  const handleAddToCart = () => {
    if (quantity <= 0) return; // nothing to add

    if (cartItem) {
      // If already in cart, increment by local quantity
      const newTotal = cartItem.quantity + quantity;
      updateQuantity(product._id, newTotal);
    } else {
      // Not in cart yet: add it, then set the intended quantity
      // (handles stores where addToCart defaults to 1)
      addToCart(product);
      if (quantity > 1) {
        updateQuantity(product._id, quantity);
      }
    }

    // Reset local selector after adding (optional; remove if you prefer to keep it)
    setQuantity(quantity);
  };

  /** Increment local quantity — does NOT touch the cart yet */
  const handleIncrement = () => {
    setQuantity((q) => q + 1);
  };

  /** Decrement local quantity — does NOT touch the cart yet */
  const handleDecrement = () => {
    setQuantity((q) => (q > 0 ? q - 1 : 0));
  };

  return (
    <div className="flex flex-col items-start gap-3 mt-3">
      {/* Add to Cart button */}
      <button
        onClick={handleAddToCart}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>

      {/* Quantity control */}
      <div className="flex items-center space-x-4">
        <button
          onClick={handleDecrement}
          disabled={quantity === 0}
          className={`px-3 py-1 rounded ${
            quantity === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-red-500 text-white hover:bg-red-600"
          } transition`}
        >
          -
        </button>

        <span className="text-lg font-medium">{quantity}</span>

        <button
          onClick={handleIncrement}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default AddToCart;
