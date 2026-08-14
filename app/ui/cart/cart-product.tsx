import { DetailedItem } from "@/app/lib/types";
import { ImageOff, X } from "lucide-react";
import Image from "next/image";
import { removeCartItem } from "@/app/lib/actions";
import { shortenText } from "@/app/lib/utils";
import RemoveCartItem from "./remove-cart-item-button";
import RemoveCartItemButton from "./remove-cart-item-button";

export default function CartProduct({ cartItem }: { cartItem: DetailedItem }) {
  const { product, size, id: cartItemId, quantity } = cartItem;
  const { image, name, price, description } = product;
  const deleteCartItem = removeCartItem.bind(null, cartItemId);
  const shortenDescription = shortenText(description, 150);

  return (
    <div className="bg-white relative w-2xl p-5 flex justify-between rounded-md mb-5 shadow-lg hover:scale-103 transition ease-in-out ">
      <form action={deleteCartItem}>
        <RemoveCartItemButton />
      </form>

      <div className="w-36 h-32 rounded-md overflow-hidden mr-10 bg-linear-to from-white to-stone-200 ">
        {image?.url ? (
          <Image
            src={image.url}
            width={360}
            height={390}
            alt={image.alt}
            className="w-full h-full object-contain"
          />
        ) : (
          <ImageOff />
        )}
      </div>
      <div className="w-125 pt-1">
        <h2 className="text-md font-bold text-[#5f5b5bd7]">{name}</h2>
        <div className="flex items-center gap-x-5 mt-4">
          <div className="flex">
            <p className="mr-3 text-[#494545] font-bold">Quantity:</p>
            <select name="" id="" defaultValue={quantity}>
              {Array.from({ length: quantity }, (_, i) => i + 1).map((num) => {
                return (
                  <option defaultValue={quantity} key={num}>
                    {num}
                  </option>
                );
              })}
            </select>
          </div>
          <p className="text-[#494545] font-bold">
            Size: <span className="font-light text-black">{size}</span>
          </p>
        </div>
        <p className="mt-4 mb-10  text-[#686464]">{shortenDescription}</p>
        <p className="absolute bottom-4 right-4 font-bold">R {price}</p>
      </div>
    </div>
  );
}
