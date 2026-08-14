import Link from "next/link";
import clsx from "clsx";
import Profile from "../profile";
import { User } from "next-auth";

interface ProfileDropdownProps {
  user:
    | ({
        id: string;
        cartId: string;
      } & User)
    | undefined;
  isModalOpen: boolean;
}
export default function ProfileDropdown({
  user,
  isModalOpen,
}: ProfileDropdownProps) {
  return (
    <div
      className={clsx(
        isModalOpen ? "absolute -right-8 top-12 bg-gray-100 z-50" : "hidden",
        "shadow-lg",
      )}
    >
      <div className="relative  max-w-64 w-64">
        <div
          className="absolute -top-3 left-1/2 translate-x-17
                     w-0 h-0
                     border-l-15 border-l-transparent
                     border-r-15 border-r-transparent
                     border-b-15 border-b-white rounded-sm"
          aria-hidden="true"
        ></div>

        <div className=" bg-white text-black text-lg ">
          {user ? (
            <Profile user={user} />
          ) : (
            <Link
              href="/login"
              className="text-center inline-block w-full  p-1.5 hover:text-gray-700"
            >
              Login/Signup
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
