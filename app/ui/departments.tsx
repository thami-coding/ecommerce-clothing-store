"use client";
import Link from "next/link";
import { Department } from "../generated/prisma/client";
import { usePathname, useSearchParams } from "next/navigation";

export default function Departments({
  departments,
}: {
  departments: Department[];
}) {
  const currentSearchParams = useSearchParams();
  const pathname = usePathname();

  const searchParams = new URLSearchParams(currentSearchParams.toString());

  return (
    <div className="bg-linear-to-br from-white to-stone-300 text-lg capitalize flex gap-x-7 justify-center py-3 font-semibold fixed top-20 w-full">
      {departments.map((department) => {
        const { id, name } = department;
        searchParams.set("department_id", id);
        return (
          <Link href={`${pathname}?${searchParams}`} key={id}>
            {name}
          </Link>
        );
      })}
    </div>
  );
}
