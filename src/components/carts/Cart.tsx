"use client"
import React from 'react';
import useCartStore from '@/src/store/cartStore';

const Cart = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCartStore();

  const handleIncrease = (_id, quantity) => {
    updateQuantity(_id, quantity + 1);
  };

  const handleDecrease = (_id, quantity) => {
    if (quantity > 1) {
      updateQuantity(_id, quantity - 1);
    } else {
      removeFromCart(_id);
    }
  };

  return (
    <div className='px-30 mt-12 grid grid-cols-4 gap-4'>
      {cart.map(item => (
        <div key={item.product._id} className='border p-4 rounded'>
          <h2>{item.product.title}</h2>

          <div className='flex items-center gap-2'>
            <span
              className='py-1 px-2 cursor-pointer bg-amber-300 rounded'
              onClick={() => handleDecrease(item.product._id, item.quantity)}
            >
              -
            </span>

            <span className='mx-2'>{item.quantity}</span>

            <span
              className='py-1 px-2 cursor-pointer bg-amber-700 text-white rounded'
              onClick={() => handleIncrease(item.product._id, item.quantity)}
            >
              +
            </span>
          </div>

          <p>Price: ${item.product.price}</p>
          <p>Total: ${(item.product.price * item.quantity).toFixed(2)}</p>

          <button
            className='p-2 mt-2 text-white rounded bg-red-500 text-sm cursor-pointer'
            onClick={() => removeFromCart(item.product._id)}
          >
            Remove
          </button>
        </div>
      ))}

      <div>
        <button
          className='p-2 mt-4 bg-gray-700 text-white rounded'
          onClick={() => clearCart()}
        >
          Clear all
        </button>
      </div>
    </div>
  );
};

export default Cart;
