"use client";
import clsx from "clsx";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

export default function Breadcrumbs() {
  const [index, setIndex] = useState(0);
  const steps = ["cart", "checkout", "payment"];
  const pathname = usePathname().slice(1);

  return (
    // remove onClick with setIndex its just so we can compile on vercel
    <div
      className="flex bg-black items-center py-1"
      onClick={() => setIndex(1)}
    >
      <Link
        href="/"
        className="text-white ml-30 mr-70 text-md font-bold text-[1.2rem]"
      >
        Threaded
      </Link>
      <div className="flex">
        {steps.map((step, i) => {
          const isActiveStep = step.toLocaleLowerCase() === pathname;
          return (
            <div className="flex items-center mr-6" key={i}>
              <div
                className={clsx(
                  " rounded-full w-7 h-7 text-sm bg-[#313131] flex items-center justify-center mr-1.5 text-[#a5a5a5]",
                  { "text-black bg-[#a5a5a5]": isActiveStep },
                )}
              >
                {i + 1}
              </div>
              <p
                className={clsx(
                  "text-[#838383] uppercase text-xs",
                  isActiveStep && "text-green-600",
                )}
              >
                {step}
              </p>
              <ChevronRight size={35} className="text-[#b1aeae6e]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
