// ProductCard.tsx
"use client"
import Image from "next/image";
import React from "react";
import imageProduct from "../../public/image/p.jpg";
import useCartStore from "../store/cartStore";
import Link from "next/link";


type Product = { _id: string | number; title: string; price: number };

const ProductCard = ({ product }: { product: Product }) => {
//   const addToCart = useCartStore((s) => s.addToCart);

  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    // addToCart expects a Product, so pass the product directly
    addToCart(product);
    console.log("Add to cart clicked for product:", product);
  };

  return (
    <div className="border border-gray-300 cursor-pointer rounded">
      <Link href={`/product/${product._id}`}>
        <Image
          src={imageProduct}
          alt="product"
          width={300}
          height={300}
          className="object-cover"
        />
      </Link>
      <h2 className="text-center uppercase text-base py-2">{product.title}</h2>
      <p className="text-center pb-2">${product.price}</p>
      <button
        onClick={handleAddToCart}
        className="py-4 w-full hover:bg-gray-600 cursor-pointer border bg-[#262626] text-white"
      >
        Add to cart
      </button>
    </div>
  );
};

export default ProductCard;
