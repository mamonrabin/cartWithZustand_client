
import Cart from '@/src/components/carts/Cart';
import Link from 'next/link';
import React from 'react';

const page = () => {
    
    return (
        <div>
            <Cart/>
            <Link href="/checkout" className='mx-30 top-12 relative px-8 py-4 bg-black text-white rounded cursor-pointer hover:bg-red-700 duration-300'>Checkout</Link>
        </div>
    );
};

export default page;