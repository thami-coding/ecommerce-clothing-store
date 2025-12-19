"use client";

import { useCart } from '@/app/lib/context/cart-context'
import clsx from 'clsx';
import { Ellipsis, Heart, HeartPlus } from 'lucide-react';
import React from 'react'
import { useFormStatus } from 'react-dom'

export default function SubmitWishList({ productId }: { productId: string }) {
 const { wishList } = useCart()
 const { pending } = useFormStatus()
 const inWhishList = wishList?.wishListItems.find((item) => item.productId === productId) !== undefined;
 const disabled = inWhishList || pending
 return (
  <button
   type="submit"
   disabled={disabled}
   className={clsx("flex h-full w-full justify-center p-1.5 gap-x-3  items-center uppercase text-sm bg-black text-white ", disabled && "bg-gray-400 cursor-not-allowed", disabled === false && "cursor-pointer")}
  >
   {pending ?
    <Ellipsis className="animate-ping ml-auto mr-auto" />
    : <><Heart />{inWhishList ? 'in wishlist' : "add to cart"}</>}

  </button>
 )
}
