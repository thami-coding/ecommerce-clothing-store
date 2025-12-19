import { User } from "next-auth";
import { Product as SingleProduct, Image } from "../generated/prisma";

export type Product = SingleProduct & { image: Image | null };
export type CartItem = {
  productId: string;
  quantity: number;
  itemTotal: number;
  price: number;
  cartId?: string;
};
export type Cart = {
  cartItems: CartItem[];
  cartTotal?: number;
  userId?: string;
  cartId?: string;
} | null;

// Promise<{
//   cartItems: ({} & {
//     id: string;
//     price: number;
//     productId: string;
//     quantity: number;
//     itemTotal: number;
//     cartId: string;
//   })[];
//   userId: string;
//   cartTotal: number;
//   cartId: string;
// } | null>


export type DetailedItem = {
  product: {
    image: {
      productId: string;
      id: string;
      alt: string;
      url: string;
    } | null;
  } & {
    price: number;
    id: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    description: string;
    slug: string;
    departmentId: string;
    categoryId: string;
  };
} & {
  productId: string;
  cartId: string;
  price: number;
  quantity: number;
  id: string;
}

export type WishType = {
  product: {
    image: {
      id: string;
      productId: string;
      alt: string;
      url: string;
    } | null;
  } & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    name: string;
    description: string;
    price: number;
    slug: string;
    departmentId: string;
    categoryId: string;
  };
} & {
  id: string;
  productId: string;
  wishListId: string | null;
}




export type WishListType = ({
  product: {
    image: {
      id: string;
      alt: string;
      url: string;
      productId: string;
    } | null;
  } & {
    id: string;
    name: string;
    description: string;
    price: number;
    createdAt: Date;
    updatedAt: Date;
    slug: string;
    departmentId: string;
    categoryId: string;
  };
} & {
  id: string;
  productId: string;
  wishListId: string | null;
})[]


export type WishListItems = {
  wishListItems: {
    id: string;
    productId: string;
    wishListId: string | null;
  }[];
  whishListId: string;
} | null

export type UserInfo = User | undefined;

export interface CartContextType {
  cart: Cart;
  wishList: WishListItems,
}