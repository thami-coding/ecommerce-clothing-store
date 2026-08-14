"use client";
import { logoutAction } from "@/app/lib/actions";

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button type="submit" className="cursor-pointer hover:text-gray-700">
        Logout
      </button>
    </form>
  );
}
