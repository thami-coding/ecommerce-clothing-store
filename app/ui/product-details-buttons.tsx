"use client";

import SizeSelector from "./size-selector";
import AddToCartButton from "./cart/add-to-cart-button";
import AddToWishListButton from "./cart/add-to-wishlist-button";
import { useState } from "react";
import { Product, WishListItems } from "../lib/types";

interface ButtonProps {
  product: Product | null;
  wishList: WishListItems;
}
export default function ProductDetailsButtons({
  product,
  wishList,
}: ButtonProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const { description, name, price } = product!;

  return (
    <div className="text text-[#686464] max-w-160">
      <h2 className="text-2xl pt-4">{name}</h2>
      <p className="mt-5 text-2xl mb-4 text-black/80">R{price}</p>
      <p>{description}</p>
      <SizeSelector selectedSize={selectedSize} setSize={setSelectedSize} />
      <div className="flex mt-8 gap-x-2">
        <AddToCartButton product={product!} size={selectedSize} />
        <AddToWishListButton product={product!} wishList={wishList} />{" "}
        {/**Fix null assertion */}
      </div>
    </div>
  );
}
