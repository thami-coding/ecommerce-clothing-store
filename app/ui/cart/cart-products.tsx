import CartProduct from "./cart-product";
import { ShoppingCart } from "lucide-react";
import { fetchDetailedCart } from "@/app/lib/data";
import { calculateCartTotal } from "@/app/lib/util";
import OrderSummary from "./order-summary";
import { formatPrice, roundToTwo } from "@/app/lib/utils";
import Link from "next/link";

export default async function CartProducts() {
  const cart = await fetchDetailedCart();
  const cartIsEmpty = cart?.length === 0;

  if (cartIsEmpty) {
    return (
      <div className="text-gray-400 flex flex-col items-center mt-28">
        <p className="text-4xl mt-5">Your Cart is Empty </p>{" "}
        <ShoppingCart className="mt-3" size={80} />
        <Link href="/products" className="underline mt-2">
          Go to products
        </Link>
      </div>
    );
  }

  const cartTotal = calculateCartTotal(cart!);
  const total = roundToTwo(cartTotal);

  return (
    <div className="flex w-screen justify-between">
      <div>
        <div className="flex gap-x-5 justify-between px-5 font-bold text-[1.3rem] sticky mb-6">
          <h2 className="text-gray-600 ">Cart Items</h2>
          <div className="flex gap-x-6">
            <span>Total:</span> <span>{formatPrice(total)}</span>
          </div>
        </div>
        <div className="w-180 h-120 overflow-scroll overflow-x-hidden ">
          {cart?.reverse().map((cartItem) => {
            return <CartProduct key={cartItem?.id} cartItem={cartItem} />;
          })}
        </div>
      </div>
      <div className="mt-10">
        <OrderSummary cartTotal={total} route="/checkout" />
      </div>
    </div>
  );
}
