"use client";

import clsx from "clsx";
import { ImageOff } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
type ImageType =
  | {
      alt?: string;
      url?: string;
    }
  | undefined;
export default function ProductImage({ image }: { image: ImageType }) {
  const [index, setIndex] = useState(0);
  const sizes = ["S", "M", "L"];

  return (
    <div className="flex mt-2 pl-3">
      {sizes.map((size, i) => {
        return (
          <button
            onClick={() => setIndex(i)}
            key={size}
            className={clsx(
              "rounded-md overflow-hidden w-20 h-17 mr-7 relative cursor-pointer mt-3",
              {
                "border border-black ": i === index,
              },
            )}
          >
            {i !== index && (
              <div className="absolute inset-0 bg-white opacity-50"></div>
            )}
            {image?.url ? (
              <Image
                src={image?.url}
                width={180}
                height={150}
                alt={image.alt ?? "No Image"}
                className="w-full h-full object-cover"
              />
            ) : (
              <ImageOff />
            )}
          </button>
        );
      })}
    </div>
  );
}
