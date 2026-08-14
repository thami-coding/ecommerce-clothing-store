import Image from "next/image";
import Ratings from "./ratings";
import Link from "next/link";
import { formatPrice, shortenText } from "../lib/utils";
import { ImageOff } from "lucide-react";
import { type Product } from "../lib/types";

export default async function Product({ product }: { product: Product }) {
  const { image, name, price, id } = product;

  return (
    <Link
      href={`/product/${id}`}
      passHref
      className="border border-[#afaeae2f] p-4 w-72 rounded-md bg-white shadow-lg transition ease-in hover:shadow-xl"
    >
      <div className="rounded-md flex justify-center overflow-hidden w-65 h-57.5 bg-linear-to from-white to-stone-200">
        {image?.url ? (
          <Image
            src={image?.url}
            width={260}
            height={230}
            alt={image.alt}
            priority
            className="w-full h-full object-contain"
          />
        ) : (
          <ImageOff />
        )}
      </div>
      <div>
        <div className="mt-5 flex justify-between items-center text-md text-[#2e2d2dd7]">
          <h3 className="font-bold  text-[#5f5b5bd7] text-sm">
            {shortenText(name, 22)}
          </h3>
          <p className="font-bold tracking-wider text-shadow-gray-500 test-sm">
            {formatPrice(price)}
          </p>
        </div>
        <Ratings />
      </div>
    </Link>
  );
}
