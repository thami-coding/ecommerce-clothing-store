'use client';

import { useEffect, useRef, useState } from "react";
import ProfileDropdown from "./login/profile-dropdown";
import { UserRound } from "lucide-react";
import { UserInfo } from "../lib/types";
import Link from "next/link";

export default function ProfileIcon({ user }: { user: UserInfo }) {
 const dropdownRef = useRef<HTMLDivElement | null>(null);
 const [isModalOpen, setIsModalOpen] = useState(false)
 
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


 return (
  <div
   ref={dropdownRef}
   onMouseOver={() => setIsModalOpen(true) }
   className="cursor-pointer relative"
  >
   {user ? (
    <div className="h-8 w-8 rounded-full border-2 border-white  flex justify-center items-center ">
     {user?.name?.slice(0, 1)}
    </div>
   ) : (
    <Link href="/login">
     <UserRound />
    </Link>
   )}
   {isModalOpen && <ProfileDropdown user={user} isModalOpen={isModalOpen} />}
  </div>
 )
}
