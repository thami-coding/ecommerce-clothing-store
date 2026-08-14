"use client";

import clsx from "clsx";
import { Dispatch, SetStateAction } from "react";

interface SizeSelectorProps {
  selectedSize: string | null;
  setSize: Dispatch<SetStateAction<string | null>>;
}
export default function SizeSelector({
  selectedSize,
  setSize,
}: SizeSelectorProps) {
  const sizes = ["S", "M", "XL", "XXL"];
  const text = "Select size";

  return (
    <>
      <p className="text-black/80 mt-8 mb-4 uppercase text-xs font-bold">
        select a size
      </p>
      <div className="flex gap-x-2 border-b-3 pb-2 border-black" title={text}>
        {sizes.map((size) => {
          return (
            <button
              className={clsx(
                "text-xs border border-black/25 h-10 w-10 rounded-full cursor-pointer border-dashed",
                selectedSize === size && "bg-black text-white",
              )}
              key={size}
              onClick={() => setSize(size)}
            >
              {size}
            </button>
          );
        })}
      </div>
    </>
  );
}
