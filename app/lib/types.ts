import { Product as SingleProduct, Image } from "../generated/prisma/client";

export type Product = SingleProduct & { image: Image | null };

export type CartItem = {
  productId: string;
  quantity: number;
  itemTotal: number;
  price: number;
  size: string | null;
  cartId?: string;
};

export type Cart = {
  cartItems: CartItem[];
  cartTotal?: number;
  userId?: string;
  cartId?: string;
} | null;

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
  size: string | null;
  quantity: number;
  id: string;
};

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
};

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
})[];

export type WishListItems = {
  wishListItems: {
    id: string;
    productId: string;
    wishListId: string | null;
  }[];
  whishListId: string;
} | null;

export interface CartContextType {
  cart: Cart;
  wishList: WishListItems;
}

export type StatCardData = {
  label: string;
  value: string;
  icon: "products" | "sales" | "income" | "expenses";
};

export type RevenuePoint = {
  month: string;
  oneTime: number;
  recurring: number;
};

export type CategoryData = {
  name: string;
  value: number;
  percent: number;
  color: string;
};

export type ActivityItem = {
  id: string;
  icon: "order" | "alert" | "campaign" | "system";
  title: string;
  subtitle: string;
  tag: string;
  tagColor: "blue" | "red" | "purple" | "green";
};

export type ProductRow = {
  id: string;
  name: string;
  emoji: string;
  stock: number;
  price: number;
  sales: number;
  earnings: number;
};

export type User = {
  id: string;
  name: string | null;
  email: string;
  phone: string | null;
  street: string | null;
  suburb: string | null;
  city: string | null;
  postalCode: string | null;
} | null;
