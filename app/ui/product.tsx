import Image from "next/image";
import Ratings from "./ratings";
import Link from "next/link";
import { shortenText } from "../lib/shorten";
import { ImageOff } from "lucide-react";
import {  type Product } from "../lib/types";

export default async function Product({ product}: { product: Product }) {
  const { image, name, price, id } = product;
 
  return (
    <Link
      href={`/product/${id}`}
      passHref
      className="border border-[#afaeae2f] p-4 w-80 rounded-md bg-white shadow-lg transition ease-in hover:shadow-xl"
    >
      <div className="rounded-md overflow-hidden h-60 bg-gradient-to-br from-white to-stone-200">
        {image?.url ? (
          <Image
            src={image?.url}
            width={290}
            height={240}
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
          <h3 className="font-bold  text-[#5f5b5bd7]">
            {name.length > 24 ? <>{shortenText(name, 20)} ...</> : name}
          </h3>
          <p className="font-bold tracking-wider text-shadow-gray-500">
            R{price}
          </p>
        </div>
        <Ratings />
      </div>   
    </Link>
  );
}
