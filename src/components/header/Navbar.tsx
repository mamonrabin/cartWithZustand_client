"use client";
import useCartStore from '@/src/store/cartStore';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    const cart = useCartStore((state) => state.cart);
    return (
        <div className='px-30 py-4 flex item-center justify-between'>
            <Link href="/">
                <h1 className='text-2xl font-bold'>My Store</h1>
            </Link>
            <Link href="/cart">
            <p><ShoppingCart /> {cart.length || 0}</p>
            </Link>
        </div>
    );
};

export default Navbar;