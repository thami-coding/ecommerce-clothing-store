import { ImageOff } from "lucide-react";
import Image from "next/image";
import { Product } from "../lib/types";
import PorductImages from "./product-images";
import Link from "next/link";
import { fetchProduct, fetchWishList } from "../lib/data";
import ProductDetailsButtons from "./product-details-buttons";

export default async function ProductDetails({
  productId,
}: {
  productId: string;
}) {
  const product: Product | null = await fetchProduct(productId);
  const wishList = await fetchWishList();
  const { image } = product!;

  return (
    <div className="pl-10">
      <div className="mt-35">
        <Link href="/products" className="mr-2 text-zinc-600">
          Home
        </Link>{" "}
        / <span>product details</span>
      </div>
      <div className="flex w-260 mt-5">
        <div className="rounded-md overflow-hidden w-90 h-96 mr-7 border border-[#afaeae2f] shadow-lg bg-linear-to-br from-white to-stone-200">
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
          <PorductImages image={{ alt: image?.alt, url: image?.url }} />
        </div>

        <ProductDetailsButtons product={product} wishList={wishList} />
      </div>
    </div>
  );
}
