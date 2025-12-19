import Link from "next/link";
import clsx from "clsx";
import { UserInfo } from "@/app/lib/types";
import Profile from "../profile";


export default function ProfileDropdown({ user, isModalOpen }: { user: UserInfo, isModalOpen: boolean }) {

  return (
    <div
      className={clsx(
        isModalOpen ? "absolute -right-8 top-12 bg-gray-100 z-50" : "hidden",
        "shadow-lg"
      )}
    >
      <div className="relative  max-w-64 w-64">
        {/*
          The Triangle Element:
          - absolute: Positions it relative to the parent (which is also relative).
          - -top-4: Moves it 16px (4 units) above the top edge of the card.
          - left-1/2: Centers it horizontally.
          - -translate-x-1/2: Corrects the centering by moving it back half its own width.
          - w-0 h-0: Makes the div have no intrinsic size.
          - border-l-[15px] border-r-[15px] border-l-transparent border-r-transparent:
            Creates transparent left and right borders, which form the "sides" of the triangle.
          - border-b-[15px] border-b-blue-600:
            Creates the solid bottom border, which forms the base of the triangle.
            Because it's positioned at -top-4, this "bottom" border appears as the top point.
            The color matches the card's border/accent.
          - rounded-sm: Adds a slight roundness to the base of the triangle.
        */}
        <div
          className="absolute -top-3 left-1/2 translate-x-17
                     w-0 h-0
                     border-l-[15px] border-l-transparent
                     border-r-[15px] border-r-transparent
                     border-b-[15px] border-b-white rounded-sm"
          aria-hidden="true" // Hide from screen readers as it's purely decorative
        ></div>

        <div className=" bg-white text-black text-lg ">
          {user ? <Profile user={user} /> : (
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
