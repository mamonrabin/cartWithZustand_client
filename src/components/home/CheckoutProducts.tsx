"use client";
import useCartStore from '@/src/store/cartStore';
import React from 'react';

const CheckoutProducts = () => {
    const { cart,removeFromCart } = useCartStore();
    return (
        <div>
            <div>
            {cart.map(item => (
        <div key={item.product._id} className='border relative p-4 rounded flex items-center justify-between mb-4'>
            <div className='flex items-center'>
          <h2>{item.product.title} *</h2>
            <span className='mx-2'>{item.quantity}</span>
          </div>

          <p>Price: ${item.product.price}</p>
          {/* <p>Total: ${(item.product.price * item.quantity).toFixed(2)}</p> */}
                <button 
                onClick={() => removeFromCart(item.product._id)}
                className='right-2 -top-3 text-[10px] bg-red-600 hover:bg-black duration-300 p-1 rounded text-white cursor-pointer absolute'>DELETE</button>
          
        </div>
      ))}
        </div>
        <div>
            <h2 className='text-lg font-semibold'>Total Amount: ${cart.reduce((total, item) => total + item.product.price * item.quantity, 0).toFixed(2)}</h2>
        </div>
        </div>
    );
};

export default CheckoutProducts;