import CartProducts from "../../ui/cart/cart-products";
import OrderSummary from "../../ui/cart/order-summary";
import { Suspense } from "react";

export default async function page() {

  return (
    <div>
      <section className="flex px-10 mt-30 justify-between">
          <CartProducts />
      </section>
    </div>
  );
}
