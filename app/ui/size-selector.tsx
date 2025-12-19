"use client";

import clsx from "clsx";
import { useState } from "react";

export default function SizeSelector() {
 const [selectedSize, setSelectedSize] = useState("");
 const sizes = ["S", "M", "XL", "XXL"];
 return (
  <>
   <p className="text-black/80 mt-8 mb-4 uppercase text-xs font-bold">
    select a size
   </p>
   <div className="flex gap-x-2 border-b-3 pb-2 border-black">
    {sizes.map((size) => {
     return (
      <button
       className={clsx("text-xs border border-black/25 h-10 w-10 rounded-full cursor-pointer", selectedSize === size && "bg-black text-white")}
       key={size}
       onClick={() => setSelectedSize(size)}
      >
       {size}
      </button>
     );
    })}
   </div>
  </>)
}
