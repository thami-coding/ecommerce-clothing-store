"use client";

import { X, LoaderCircle } from "lucide-react";
import { useFormStatus } from "react-dom";

export default function RemoveCartItemButton() {
  const { pending } = useFormStatus();

  return (
    <div className="absolute right-4 text-[#c0c0c0] flex gap-x-2 ">
      {pending ? (
        <LoaderCircle className="animate-spin" />
      ) : (
        <button type="submit" className="cursor-pointer">
          <X size={20} />
        </button>
      )}
    </div>
  );
}
