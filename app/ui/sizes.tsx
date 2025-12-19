"use client";
import { useState } from "react";
import clsx from "clsx";

export default function Sizes() {
  const [index, setIndex] = useState(0);
  
  const sizes = ["S", "M", "L", "XL"];
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    index: number
  ) => {
    
    event.stopPropagation();
    event.preventDefault()
    setIndex(index);
  };

  return (
    <div className="flex gap-x-1">
      {sizes.map((size, i) => {
        return (
          <button
            type="button"
            key={size}
            onClick={(event) => handleClick(event, i)}
            className={clsx(
              "text-white bg-black rounded-md px-2 cursor-pointer",
              { "bg-zinc-600": index === i }
            )}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
