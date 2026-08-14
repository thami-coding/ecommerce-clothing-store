import { HeartCrackIcon } from "lucide-react";
import { fetchDetailedWishList } from "../lib/data";
import Wish from "./wish";
import Link from "next/link";

export default async function WishList() {
  const wishlist = await fetchDetailedWishList();

  if (!wishlist) {
    return (
      <div className="text-gray-400 flex flex-col items-center mt-40 pt-4">
        <p className="text-4xl mt-5">Your Wish List is Empty </p>{" "}
        <HeartCrackIcon className="mt-3" size={80} />
        <Link href="/products" className="underline mt-2">
          Go to products
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-30 ml-10">
      <h2 className="text-2xl sticky">Wish List Items</h2>
      <div className="overflow-scroll overflow-x-hidden max-w-4xl w-212 h-120">
        {wishlist.map((item) => {
          return <Wish key={item.id} wish={item} />;
        })}
      </div>
    </div>
  );
}
