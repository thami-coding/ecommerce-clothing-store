
import { DetailedItem } from "@/app/lib/types";
import { ImageOff, X } from "lucide-react";
import Image from "next/image";
import { removeCartItem } from "@/app/lib/actions";


export default function CartProduct({ cartItem }: { cartItem: DetailedItem }) {
  const { product, id: cartItemId } = cartItem;
  const { image, name, price, description } = product;
  const deleteCartItem = removeCartItem.bind(null, cartItemId);
  const amount = 0;
  return (

    <div className="bg-white relative  p-5  flex rounded-md mb-5  shadow-lg hover:scale-103 transition ease-in-out ">
      <form action={deleteCartItem}>
        <button type="submit" className="absolute right-4 text-[#c0c0c0] flex gap-x-2 cursor-pointer">
          <X size={20} />
        </button>
      </form>

      <div className="rounded-md  overflow-hidden w-[12rem] max-h-[10rem]  mr-10 bg-gradient-to-br from-white to-stone-200 ">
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
      <div className="pt-1">
        <h2 className="text-md font-bold text-[#5f5b5bd7]">{name}</h2>
        <div className="flex items-center gap-x-5 mt-4">
          <div className="flex">
            <p className="mr-3 text-[#494545] font-bold">Quantity:</p>
            <select name="" id="" defaultValue={amount}>
              {Array.from({ length: amount }, (_, i) => i + 1).map((num) => {
                return (
                  <option defaultValue={amount} key={num}>
                    {num}
                  </option>
                );
              })}
            </select>
          </div>
          <p className="text-[#494545] font-bold">
            Size: <span className="font-light text-black">M</span>
          </p>
        </div>
        <p className="mt-4 mb-10 w-[550] text-[#686464] pr-20">{description}</p>
        <p className="absolute bottom-4 right-4 font-bold">R{price}</p>
      </div>
    </div>
  );
}
