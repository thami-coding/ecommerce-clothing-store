import { Pencil, SquarePlus, Trash } from "lucide-react";
import OrderSummary from "./cart/order-summary";
import Breadcrumbs from "./breadcrumbs";
import { fetchDetailedCart, fetchUser } from "../lib/data";
import Link from "next/link";
import { calculateCartTotal } from "../lib/util";

export default async function ShippingDetails() {
  const user = await fetchUser();
  const cart = await fetchDetailedCart();
  const cartTotal = calculateCartTotal(cart!);

  return (
    <div>
      <Breadcrumbs />
      <div className="p-10">
        <h2 className="mb-10 text-2xl">
          Please select your address so we can give you available delivery
          options
        </h2>
        <div className="flex justify-between space-x-20">
          <div className="flex-1">
            <table className="table-auto text-[#332f2fde] bg-white shadow-lg w-full">
              <thead>
                <tr>
                  <th className="border border-[#d8d3d3a6] px-4 py-2 text-left">
                    Delivery Address
                  </th>
                  <th className="border border-[#d8d3d3a6] px-4">Edit</th>
                  <th className="border border-[#d8d3d3a6] px-4">Delete</th>
                  <th className="border border-[#d8d3d3a6] px-4">Select</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-[#d8d3d3a6] p-5 flex flex-col gap-y-1">
                    <span className="font-semibold text-sm">
                      {user?.street}, {user?.suburb}, {user?.city},{" "}
                      {user?.postalCode}
                    </span>
                    <span className="mt-2 text-sm">
                      <span>
                        Recepient: {user?.name}, {user?.phone}
                      </span>
                    </span>
                  </td>
                  <td className="border border-[#d8d3d3a6]">
                    <Link
                      href="/account"
                      className="flex justify-center mr-auto ml-auto cursor-pointer"
                    >
                      <Pencil className="hover:text-green-500" />
                    </Link>
                  </td>
                  <td className="border border-[#d8d3d3a6]">
                    <button className="block mr-auto ml-auto cursor-pointer ">
                      <Trash className="hover:text-red-500" />
                    </button>
                  </td>
                  <td className="text-center border border-[#d8d3d3a6] cursor-pointer">
                    <input type="radio" name="" id="" />
                  </td>
                </tr>
              </tbody>
            </table>
            <Link
              href="/account"
              className="flex w-fit gap-x-1 bg-[#cecdcd80] p-2 items-center mt-3  ml-auto font-bold rounded-sm cursor-pointer shadow-lg"
            >
              <SquarePlus className="text-green-500" />
              <span className="uppercase text-xs">add address</span>
            </Link>
          </div>
          <OrderSummary
            cartTotal={cartTotal}
            linkText="Continue to payment"
            route="/payment"
          />
        </div>
      </div>
    </div>
  );
}
