"use client";

import { useCart } from "@/app/lib/context/cart-context";
import clsx from "clsx";
import { Ellipsis, ShoppingCart } from "lucide-react";
import { useFormStatus } from "react-dom";

export default function SubmitCart({
  productId,
  size,
}: {
  productId: string;
  size: string | null;
}) {
  const { cart } = useCart();
  const { pending } = useFormStatus();
  const isProductInCart =
    cart?.cartItems.find((item) => item.productId === productId) !== undefined;
  const buttonText = isProductInCart ? "in cart" : "add to cart";
  const disabled = isProductInCart || pending || size === null;

  return (
    <button
      type="submit"
      disabled={disabled}
      className={clsx(
        "flex h-full w-full justify-center p-1.5 gap-x-3  items-center uppercase text-sm bg-black text-white ",
        disabled && "bg-gray-400 cursor-not-allowed",
        disabled === false && "cursor-pointer",
      )}
    >
      {pending ? (
        <Ellipsis className="animate-ping ml-auto mr-auto" />
      ) : (
        <>
          <ShoppingCart />
          {buttonText}
        </>
      )}
    </button>
  );
}
