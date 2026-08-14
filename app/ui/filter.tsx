"use client";
import clsx from "clsx";
import { Check } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Filter({
  filter,
  type,
  index,
  activeIndex,
  setActiveIndex,
}: {
  filter: {
    name: string;
    id: string;
    slug: string;
  };
  index: number;
  activeIndex: number;
  type?: string;
  setActiveIndex: (index: number) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { push } = useRouter();
  let params = new URLSearchParams(searchParams);

  const handleClick = () => {
    setActiveIndex(index);
    if (filter.name === "All") {
      const category_id = params.get("category_id");
      if (!category_id) {
        push("/products");
        return;
      }
      push(`/products?category_id=${category_id}`);
      return;
    }

    if (type === "department") {
      params.has("department_id")
        ? params.set("department_id", filter.id)
        : params.append("department_id", filter.id);
    }

    if (type === "category") {
      params.has("category_id")
        ? params.set("category_id", filter.id)
        : params.append("category_id", filter.id);
    }

    push(`${pathname}?${params}`);
  };

  const isSelected = activeIndex === index;

  return (
    <button
      onClick={handleClick}
      className={clsx(
        "flex justify-start items-center w-56 gap-x-1.5 cursor-pointer",
        isSelected && "font-bold",
      )}
    >
      <span
        className={clsx(
          "flex justify-center items-center h-4 w-4 bg-black  border border-black text-white rounded-full cursor-pointer",
          !isSelected && "bg-white",
        )}
      >
        {isSelected && <Check size={17} />}
      </span>

      {filter.name}
    </button>
  );
}
