"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { WishListItems, type CartItem } from "./types";
import { AuthError } from "next-auth";
import { auth, signIn, signOut } from "@/auth";
import prisma from "@/lib/prisma";
import bcrypt, { genSalt } from "bcrypt";
import { redirect } from "next/navigation";

export const createCart = async (userId: string) => {
  const cart = await prisma.cart.create({
    data: { userId },
  });

  return cart;
};

export const createWishListAction = async () => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return redirect("/login");

  const wishList = await prisma.wishList.create({ data: { userId } });
  return wishList;
};

export const addToWishListAction = async (
  productId: string,
  wishList: WishListItems,
) => {
  const session = await auth();
  const userId = session?.user.id;
  let wishListId = wishList?.whishListId;

  if (!userId) {
    redirect("/login");
  }

  if (!wishListId) {
    wishListId = (await createWishListAction()).id;
  }

  const wishListItemSchema = z.object({
    productId: z.uuidv4(),
    wishListId: z.uuidv4(),
  });

  const validatedFields = wishListItemSchema.safeParse({
    productId,
    wishListId,
  });

  if (!validatedFields.success) {
    throw new Error("failes to add to wishlit");
  }
  const data = validatedFields.data;

  await prisma.wishListItem.create({ data });
  revalidatePath("/products/[id]");
};

export const updateCartItem = async (data: {
  productId: string;
  cartId: string;
  amount: number;
  quantity: number;
  price: number;
}) => {
  const { cartId, price, productId, quantity } = data;
  const itemTotal = price * quantity;
  await prisma.cartItem.upsert({
    where: {
      cartId_productId: {
        cartId: data.cartId,
        productId: data.productId,
      },
    },
    update: {
      quantity: {
        increment: 1,
      },
      itemTotal,
    },
    create: {
      cartId,
      productId,
      price,
      itemTotal,
      quantity,
    },
  });
};

export const addToCartAction = async (cartItem: CartItem) => {
  const session = await auth();
  const userId = session?.user.id;

  if (!userId) {
    redirect("/login");
  }

  const cartItemSchema = z.object({
    productId: z.string(),
    cartId: z.uuidv4(),
    itemTotal: z.coerce
      .number()
      .gt(0, { error: "Please enter an amount greater tan 0." }),
    price: z.number(),
    size: z.string(),
    quantity: z.number(),
  });

  const validatedFields = cartItemSchema.safeParse({
    ...cartItem,
  });

  if (!validatedFields.success) {
    //return errors here
    return;
  }
  const data = validatedFields.data;
  await prisma.cartItem.create({ data });
  revalidatePath("/");
};

export const removeCartItem = async (id: string) => {
  await prisma.cartItem.delete({ where: { id } });
  revalidatePath("/cart");
};

const ProfileSchema = z.object({
  name: z.string(),
  phone: z.string(),
  street: z.string(),
  suburb:z.string(),
  city: z.string(),
  postalCode: z.string(),
});

type ProfileState = {
  errors?: {
    name?: string[];
    phone?: string[];
    street?: string[];
    city?: string[];
    postalCode?: string[];
  };
};
export const updateProfileAction = async (
  prevState: any,
  formData: FormData,
): Promise<ProfileState> => {
  const session = await auth();
  const userId = session?.user?.id;

  const parsed = ProfileSchema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    street: formData.get("street"),
    suburb: formData.get("suburb"),
    city: formData.get("city"),
    postalCode: formData.get("postalCode"),
  });

  if (!parsed.success) {
    return { errors: parsed?.error.flatten().fieldErrors };
  }

  const data = parsed!.data;
  await prisma.user.update({ where: { id: userId }, data });
  return { errors: {} };
};

export const authenticate = async (
  prevState: string | undefined,
  formData: FormData,
) => {
  const isRegister = formData.has("register");
  if (isRegister) {
    const email = formData.get("email");
    const password = formData.get("password");
    const name = formData.get("name");
    const userInput = { email, password, name };
    const parsedData = z
      .object({
        email: z.email(),
        password: z.string(),
        name: z.string(),
      })
      .safeParse(userInput);
    if (parsedData.success) {
      const data = parsedData.data;
      const salt = await genSalt();
      const hashedPassword = await bcrypt.hash(data.password, salt);

      try {
        await prisma.user.create({
          data: { ...data, password: hashedPassword },
        });
      } catch (error) {
        return "Something went wrong.Please try again later";
      }
      redirect("/login");
    }
  } else {
    try {
      await signIn("credentials", formData);
    } catch (error) {
      if (error instanceof AuthError) {
        switch (error.type) {
          case "CredentialsSignin":
            console.log(error.cause);
            return "Invalid credentials.";
          default:
            return "Something went wrong.";
        }
      }
      throw error;
    }
  }
};

export const logoutAction = async () => {
  await signOut({ redirectTo: "/products" });
};
