
import CartProduct from "./cart-product";
import { ShoppingCart } from "lucide-react";
import { fetchDetailedCart } from "@/app/lib/data";
import { calculateCartTotal } from "@/app/lib/util";
import OrderSummary from "./order-summary";


export default async function CartProducts() {

  const cart = await fetchDetailedCart();

  if (!cart) {
    return (
      <div className="text-gray-400 text-4xl flex flex-col items-center">
        <p>Your Cart is Empty </p>  <ShoppingCart size={100} />
      </div>
    );
  }
  const cartTotal = calculateCartTotal(cart);
  return (
    <div className="flex justify-between w-full">
      <div>
        <div className="flex gap-x-5 justify-between px-5 font-bold text-[1.3rem] sticky  mr-5  mb-2">
          <h2 className="text-gray-600 ml-3">Cart Items</h2>
          <div className=" flex gap-x-6">
            <span>Total:</span> <span>R{cartTotal}</span>
          </div>
        </div>
        <div className="w-[53rem] h-[30rem] overflow-scroll p-5 overflow-x-hidden ">
          {cart.reverse().map((cartItem) => {
            return <CartProduct key={cartItem?.id} cartItem={cartItem} />;
          })}
        </div>
      </div>
      <div className="mt-10">
        <OrderSummary cartTotal={cartTotal} />
      </div>
    </div>
  );
}
