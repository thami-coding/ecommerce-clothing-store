"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Category, Department } from "../generated/prisma/client";
import Filter from "./filter";
import { useEffect, useState } from "react";

export default function Filters({
  categories,
  departments,
}: {
  categories: Category[];
  departments: Department[];
}) {
  const [price, setPrice] = useState(5000);
  const [departmentIndex, setDepartmentIndex] = useState(0);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const pathname = usePathname();
  const searchParams = useSearchParams();
  let params = new URLSearchParams(searchParams);
  const { push } = useRouter();
  const allDepartments = [
    { name: "All", slug: "all", id: "b24ca083-938e-4993-9702-d0cd99c30b5b" },
    ...departments,
  ];

  const changePriceInUrl = (price: string) => {
    params.has("price")
      ? params.set("price", price)
      : params.append("price", price);
    if (!params.has("sort")) {
      params.append("sort", "desc");
    }
    push(`${pathname}?${params}`);
  };

  const handleChange = (price: string) => {
    setPrice(Number(price));
  };

  const handleMouseUp = () => {
    changePriceInUrl(price.toString());
  };

  useEffect(() => {
    const urlPrice = Number(searchParams.get("price"));
    if (urlPrice && urlPrice !== price) {
      setPrice(urlPrice);
    } else if (!urlPrice && price !== 5000) {
      setPrice(5000);
    }
  }, [searchParams]);

  return (
    <div className="px-4 pb-4 border border-black/20 fixed ml-1">
      <div>
        <h2 className="font-semibold mt-4 mb-1 text-[#312f2fd8]">
          Departments:
        </h2>
        {allDepartments.map((department, index) => {
          return (
            <Filter
              key={department.id}
              type="department"
              index={index}
              filter={department}
              activeIndex={departmentIndex}
              setActiveIndex={setDepartmentIndex}
            />
          );
        })}
      </div>
      <div className="mt-8">
        <h2 className="font-semibold mb-1 text-[#312f2fd8]">Filters:</h2>
        {categories.map((category, index) => {
          return (
            <Filter
              key={category.id}
              index={index}
              type="category"
              filter={category}
              activeIndex={categoryIndex}
              setActiveIndex={setCategoryIndex}
            />
          );
        })}
      </div>
      <div>
        <p className="font-semibold mt-5 text-[#312f2fd8]">Price:</p>
        <input
          type="range"
          id=""
          max={5000}
          min={200}
          step={100}
          className="accent-black block w-full"
          value={price}
          onChange={(e) => handleChange(e.target.value)}
          onMouseUp={handleMouseUp}
        />
        <p className="text-right mt-2">R {price}</p>
      </div>
    </div>
  );
}
