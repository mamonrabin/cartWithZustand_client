import ProductCard from '@/src/card/ProductCard';
import React from 'react';

const AllProducts = ({products}) => {
    console.log(products);
    return (
        <div className='px-30 mt-12 pb-12'>
            <div className='grid grid-cols-4 gap-4'>
                {
                    products.map(product => <ProductCard key={product._id} product={product}/>)
                }
            </div>
        </div>
    );
};

export default AllProducts;