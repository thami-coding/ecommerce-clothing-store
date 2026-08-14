"use client";

import { addToCartAction } from "@/app/lib/actions";
import { useCart } from "@/app/lib/context/cart-context";
import { Product } from "@/app/lib/types";
import SubmitCart from "./submit-cart";

export default function AddCartButton({
  product,
  size,
}: {
  product: Product;
  size: string | null;
}) {
  const { cart } = useCart();
  const { price, id } = product;
  const newIetm = {
    cartId: cart?.cartId,
    itemTotal: price,
    productId: id,
    quantity: 1,
    price,
    size,
  };
  const AddToCart = addToCartAction.bind(null, newIetm);

  return (
    <form action={AddToCart} className="flex-1/2 flex">
      <SubmitCart productId={product.id} size={size} />
    </form>
  );
}
