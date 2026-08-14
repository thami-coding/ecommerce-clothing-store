"use client";

import { useFormStatus } from "react-dom";

export default function ProfileButtons() {
  const { pending } = useFormStatus();

  return (
    <div className="flex items-center justify-end gap-x-4">
      <button
        type="button"
        className="text-sm font-semibold text-gray-900 hover:text-gray-700"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50"
      >
        {pending ? "Saving..." : "Save Changes"}
      </button>
    </div>
  );
}
