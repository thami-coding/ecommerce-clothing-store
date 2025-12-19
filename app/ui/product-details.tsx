
import { ShoppingCart, Heart, ImageOff, Ellipsis } from "lucide-react";
import Image from "next/image";
import { Product } from "../lib/types";
import PorductImages from "./product-images";
import { notFound } from "next/navigation";
import Link from "next/link";
import SizeSelector from "./size-selector";
import { fetchProduct } from "../lib/data";
import AddToCartButton from "./cart/add-to-cart-button";
import AddToWishListButton from "./cart/add-to-wishlist-button";

export default async function ProductDetails({ productId }: { productId: string }) {

  const product: Product | null = await fetchProduct(productId);
  if (!product) {
    notFound();
  }
  const { image, name, description, price, id } = product;

  return (
    <div className="pl-10">
      <div className="mt-35">
        <Link href="/products" className="mr-2 text-zinc-600">Home</Link> / <span>{product.name}</span>
      </div>
      <div className="flex w-[65rem] mt-5">
        <div className="rounded-md overflow-hidden w-90 h-[24rem] mr-7 border border-[#afaeae2f] shadow-lg bg-gradient-to-br from-white to-stone-200">
          {image?.url ? (
            <Image
              src={image.url}
              width={360}
              height={390}
              alt={image.alt}
              className="w-full h-full object-contain transition-transform ease-in-out hover:scale-130"
            />
          ) : (
            <ImageOff />
          )}
          {/* Image Gallery */}
          <PorductImages image={{ alt: image?.alt, url: image?.url }} />
        </div>

        <div className=" text text-[#686464] max-w-[40rem]">
          <h2 className="text-2xl pt-4">{name}</h2>
          <p className="mt-5 text-2xl mb-4 text-black/80">R{price}</p>
          <p>{description}</p>
          <SizeSelector />
          <div className="flex  mt-8 gap-x-2">
            <AddToCartButton product={product} />
            <AddToWishListButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
