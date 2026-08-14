"use client";

import { useEffect, useRef, useState } from "react";
import ProfileDropdown from "./login/profile-dropdown";
import { UserRound } from "lucide-react";
import Link from "next/link";
import { User } from "next-auth";

interface ProfileIconProps {
  user:
    | ({
        id: string;
        cartId: string;
      } & User)
    | undefined;
}
export default function ProfileIcon({ user }: ProfileIconProps) {
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const element = dropdownRef.current;
      if (element && !element.contains(event.target as Node)) {
        setIsModalOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  });

  const firstLetterCapitalized = user?.name?.slice(0, 1).toLocaleUpperCase();

  return (
    <div
      ref={dropdownRef}
      onMouseOver={() => setIsModalOpen(true)}
      className="cursor-pointer relative"
    >
      {user ? (
        <div className="h-8 w-8 rounded-full border-2 border-white flex justify-center items-center ">
          {firstLetterCapitalized}
        </div>
      ) : (
        <Link href="/login">
          <UserRound />
        </Link>
      )}
      {isModalOpen && <ProfileDropdown user={user} isModalOpen={isModalOpen} />}
    </div>
  );
}
