import { Pencil, SquarePlus, Trash } from "lucide-react";
import React from "react";
import OrderSummary from "./cart/order-summary";
import Breadcrumbs from "./breadcrumbs";

export default function ShippingDetails() {
  return (
    <div>
      <Breadcrumbs />
      <div className="p-10">
        <h2 className="mb-10 text-2xl">
          Please select your address so we can give you available delivery options
        </h2>
        <div className="flex justify-between">
          <div>
            <table className="table-auto  text-[#332f2fde] bg-white shadow-lg">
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
                  <td className=" border border-[#d8d3d3a6] w-96 p-5 flex flex-col gap-y-1">
                    <span>34 Thorny Hill place </span>
                    <span> Newlands West</span>
                    <span>Durban, 4037</span>
                    <span className="mt-2">
                      <span className="font-bold">Recepient:</span> Thamsanqa
                      Gumede, 0659972023
                    </span>
                  </td>
                  <td className="border border-[#d8d3d3a6]">
                    <button className="block mr-auto ml-auto cursor-pointer">
                      <Pencil className="hover:text-green-500" />
                    </button>
                  </td>
                  <td className="border border-[#d8d3d3a6]">
                    <button className="block mr-auto ml-auto cursor-pointer ">
                      <Trash className="hover:text-red-500"/>
                    </button>
                  </td>
                  <td className="text-center border border-[#d8d3d3a6] cursor-pointer">
                    <input type="radio" name="" id="" />
                  </td>
                </tr>
              </tbody>
            </table>
            <button className="flex gap-x-1 bg-[#cecdcd80] p-2 items-center mt-3  mr-auto font-bold rounded-sm cursor-pointer shadow-lg">
              <SquarePlus className="text-green-500" />
              <span className="uppercase text-xs">add address</span>
            </button>
          </div>
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
