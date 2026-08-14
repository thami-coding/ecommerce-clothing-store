import { WishType } from "../lib/types";
import { Heart, ImageOff, X } from "lucide-react";
import Image from "next/image";

export default function Wish({ wish }: { wish: WishType }) {
  const { product } = wish;
  const { price, image, name, description } = product;

  return (
    <div className="bg-white border border-gray-200 mt-5 relative  p-5 flex rounded-md mb-5  shadow-lg hover:scale-103 transition ease-in-out  w-3xl">
      <form>
        <button
          type="submit"
          className="absolute right-4 text-[#c0c0c0] flex gap-x-2 cursor-pointer"
        >
          <Heart fill="#c0c0c0" size={20} />
          <X size={20} />
        </button>
      </form>

      <div className="rounded-md  overflow-hidden w-48m ax-h-40  mr-10 bg-linear-to-br from-white to-stone-200 ">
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
        <h2 className="text-md font-bold">{name}</h2>
        <div className="flex items-center gap-x-5 mt-4">
          <p className="text-[#aaaaaa] font-bold">
            Size: <span className="font-light text-black">M</span>
          </p>
        </div>
        <p className="mt-4 mb-10 w-[550] text-[#686464]">{description}</p>
        <p className="absolute bottom-4 right-4 font-bold">R{price}</p>
      </div>
    </div>
  );
}
