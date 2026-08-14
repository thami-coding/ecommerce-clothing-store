"use client";

import clsx from "clsx";
import { Check } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function DepartmenFilter({
  index,
  filter,
  activeIndex,
  setActiveIndex,
}: {
  index: number;
  activeIndex: number | null;
  setActiveIndex: (index: number) => void;
  filter: {
    name: string;
    id: string;
    slug: string;
  };
}) {
  const { push } = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  let params = new URLSearchParams(searchParams);
  const handleClick = () => {
    setActiveIndex(index);
    params.has("department_id")
      ? params.set("department_id", filter.id)
      : params.append("department_id", filter.id);
    push(`${pathname}?${params}`);
  };

  const isCheck = activeIndex === index;
  return (
    <button
      onClick={handleClick}
      className={clsx(
        "flex justify-start items-center w-60 gap-x-1.5 cursor-pointer",
        isCheck && "font-bold",
      )}
    >
      <span
        className={clsx(
          "flex justify-center items-center h-4 w-4 bg-black  border border-black text-white rounded-full cursor-pointer",
          !isCheck && "bg-white",
        )}
      >
        {isCheck && <Check size={17} />}
      </span>

      {filter.name}
    </button>
  );
}
