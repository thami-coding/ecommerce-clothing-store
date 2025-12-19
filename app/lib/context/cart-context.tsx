"use client";

import { createContext, ReactNode, use, useContext } from "react"
import { Cart, CartContextType } from "../types"

const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

export default function CartProvider({ children, cartPromise, wishListPromise }: {
  children: ReactNode, cartPromise: Promise<Cart>, wishListPromise: Promise<{
    wishListItems: {
      id: string;
      productId: string;
      wishListId: string | null;
    }[];
    whishListId: string;
  } | null>
}) {
  const cart = use(cartPromise);
  const wishList = use(wishListPromise);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishList
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
