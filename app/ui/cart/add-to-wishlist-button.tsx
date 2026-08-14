"use client";

import { addToWishListAction } from "@/app/lib/actions";
import { Product, WishListItems } from "@/app/lib/types";
import SubmitWishList from "./submit-wishlist";

export default function AddToWishList({
  product,
  wishList,
}: {
  product: Product;
  wishList: WishListItems;
}) {
  const addToWishList = addToWishListAction.bind(null, product.id, wishList);
  const inWhishList =
    wishList?.wishListItems.find((item) => item.productId === product.id) !==
    undefined;

  return (
    <form action={addToWishList} className="flex-1/2 flex">
      <SubmitWishList inWhishList={inWhishList} />
    </form>
  );
}
