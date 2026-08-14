import { auth } from "@/auth";
import CartProducts from "../../ui/cart/cart-products";
import { redirect } from "next/navigation";

export default async function page() {
  const session = await auth();
  if (!session) redirect("/login");

  return (
    <div>
      <section className="flex px-5 mt-30 justify-center">
          <CartProducts />
      </section>
    </div>
  );
}
