"use client";

import { useCart } from "@/app/lib/context/cart-context";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function Cart() {
  const { cart } = useCart();

  return (
    <Link href="/cart" className="relative">
      <ShoppingCart />
      <span className="px-1.5 rounded-full bg-white absolute -top-3 -right-3 font-bold text-[#312e2ee3]">
        {cart?.cartItems?.length || 0}
      </span>
    </Link>
  );
}
