import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import slugify from "slugify";
import { createCart } from "./actions";

type ParamsType =
  | {
      query?: string;
      page?: string;
      sort?: string;
      price?: string;
      category_id?: string;
      department_id?: string;
    }
  | undefined;
export const fetchPaginatedProducts = async (searchParams: ParamsType) => {
  const searchTerm = searchParams?.query || "";
  const departmentId = searchParams?.department_id || "";
  const categoryId = searchParams?.category_id || "";
  const price = Number(searchParams?.price); //TODO: fix this very fragile
  const currentPage = Number(searchParams?.page) || 1;
  const sort = searchParams?.sort || "asc";
  const limit = 10;
  const skip = (currentPage - 1) * limit;

  let slug: string;
  if (searchTerm) {
    slug = slugify(searchTerm, { replacement: "-" });
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where: {
        ...(searchTerm && {
          slug: {
            contains: searchTerm,
            mode: "insensitive",
          },
        }),
        ...(departmentId && { departmentId }),
        ...(categoryId && { categoryId }),
        ...(price && { price: { lte: price } }),
      },
      skip,
      take: limit,
      orderBy: {
        price: "desc",
      },

      include: {
        image: true,
      },
    }),

    prisma.product.count({
      where: {
        ...(searchTerm && {
          slug: {
            contains: searchTerm,
            mode: "insensitive",
          },
        }),
        ...(departmentId && { departmentId: departmentId }),
        ...(categoryId && { categoryId: categoryId }),
        ...(price && { price: price }),
      },
    }),
  ]);

  const totalPages = Math.ceil(total / limit);

  return { products, totalPages };
};

export const fetchProduct = async (productId: string) => {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { image: true },
  });

  return product;
};

export const fetchDepartments = async () => {
  const departments = await prisma.department.findMany();
  return departments;
};

export const fetchCategories = async () => {
  const categories = await prisma.category.findMany();
  return categories;
};

export const fetchUser = async () => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return null;
  const user = await prisma.user.findUnique({
    where: { id: userId },
    omit: { password: true },
  });

  return user;
};

export const fetchCart = async () => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return null;

  const cart = await prisma.cart.findUnique({
    where: { userId },
    include: { cartItems: {} },
  });

  if (!cart) {
    const { cartTotal, id } = await createCart(userId);
    return { cartItems: [], cartTotal, userId, cartId: id };
  }

  const { cartItems, cartTotal, id } = cart;
  return { cartItems, cartTotal, userId, cartId: id };
};

export const fetchDetailedCart = async () => {
  const session = await auth();
  const userId = session?.user.id;
  if (!userId) return null;

  const cart = await prisma.cart.findUnique({ where: { userId } });

  if (!cart) return null;

  const detailedCart = await prisma.cartItem.findMany({
    where: { cartId: cart.id },
    include: { product: { include: { image: true } } },
  });

  return detailedCart;
};

export const fetchWishList = async () => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return null;
  }

  const wishList = await prisma.wishList.findUnique({
    where: { userId },
    include: { wishListItems: {} },
  });

  if (!wishList) {
    return null;
  }
  const { wishListItems, id: whishListId } = wishList;
  return { wishListItems, whishListId };
};
export const fetchDetailedWishList = async () => {
  const session = await auth();
  const userId = session?.user.id;
  if (!userId) {
    return null;
  }
  const wishList = await prisma.wishList.findUnique({ where: { userId } });

  if (!wishList) {
    return;
  }

  const { id } = wishList;
  const detailedWishList = await prisma.wishListItem.findMany({
    where: { wishListId: id },
    include: { product: { include: { image: true } } },
  });

  return detailedWishList;
};
