import { fetchCart } from "@/app/lib/data";
import { formatPrice } from "@/app/lib/utils";
import Link from "next/link";

export default async function OrderSummary({
  cartTotal,
  linkText = "checkout now",
  route,
}: {
  cartTotal: number;
  linkText?: string;
  route: string;
}) {
  const total = formatPrice(cartTotal); // TODO: change const name
  return (
    <div className="py-4 px-6 w-90 text-[#383636] bg-white h-min  rounded-md shadow-lg">
      <h2 className="text-2xl mb-5 text-zinc-600 pt-3">Your Order</h2>
      <div className="flex mb-3 justify-between">
        <p>Cart Total</p>
        <p className="font-bold">{total}</p>
      </div>
      <div className="flex mb-5 ont-bold border-b border-gray-300 justify-between pb-4">
        <p>Delivery Fee</p>
        <p className="font-bold">FREE</p>
      </div>

      <div className="flex justify-between text-black">
        <p className="uppercase font-bold">Total to pay</p>
        <p className="font-bold">{total}</p>{" "}
        {/**TODO: refactor this to a function <p className="font-bold">R {cartTotal}</p>{" "}*/}
      </div>
      <Link
        href={route} //TODO: CHange to path
        className=" block w-full text-white text-center bg-black p-2 uppercase mt-4 tracking-wider  hover:bg-gray-900"
      >
        {linkText}
      </Link>
    </div>
  );
}
