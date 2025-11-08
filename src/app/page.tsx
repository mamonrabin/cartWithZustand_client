import React from 'react';
import AllProducts from '../components/home/AllProducts';
import { getAllProducts } from '../services/products';

const page = async() => {
  const {data:products} = await getAllProducts();
  return (
    <div>
      <AllProducts products={products}/>
    </div>
  );
};

export default page;