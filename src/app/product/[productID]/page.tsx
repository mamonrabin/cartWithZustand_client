import { getProductById } from '@/src/services/products';
import AddToCart from '@/src/utlity/AddToCart';
import React from 'react';


interface ProductProps {
  params: Promise<{
    productID: string;
  }>;
}

const page = async({ params }: ProductProps) => {
    const resolvedParams = await params;
      const { data: product } = await getProductById(resolvedParams.productID);
    return (
        <div className='px-30 mt-12'>
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p>${product.price}</p>

            <div>
                <AddToCart product={product} />
            </div>
        </div>
    );
};

export default page;