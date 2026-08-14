"use client";

import { useDebouncedCallback } from "use-debounce";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import slugify from "slugify";
import { Search } from "lucide-react";

export default function SearchInput() {
  const pathname = usePathname();
  const currentSearchParams = useSearchParams();
  const searchParams = new URLSearchParams(currentSearchParams.toString());

  const { replace, push } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    searchParams.set("page", "1");
    if (term) {
      searchParams.set("query", slugify(term, { replacement: "-" }));
    } else {
      searchParams.delete("query");
    }
    push(`${pathname}?${searchParams.toString()}`);
  }, 500);

  return (
    <div className="flex w-xl mx-36">
      <label
        htmlFor="search"
        className="flex pl-4 w-full rounded-2xl bg-[#313131] text-[#bbbbbb] items-center"
      >
        <Search size={14} className="text-[#bbbbbb] cursor-pointer" />
        <input
          id="search"
          type="text"
          placeholder="Search"
          defaultValue={searchParams.get("query")?.toString()}
          onChange={(e) => {
            handleSearch(e.target.value);
          }}
          className="pl-2 text-sm block w-full focus:outline-none focus:ring-0 focus:border-transparent"
        />
      </label>
    </div>
  );
}
