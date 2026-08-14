import { Heart, ShoppingCart } from "lucide-react";
import Link from "next/link";
import ProfileIcon from "./profile-icon";
import { auth } from "@/auth";
import SearchInput from "./search-input";
import Cart from "./cart/cart";



export default async function Navbar() {
  const session = await auth();
  const user = session?.user;
  console.log(user);

  return (
    <nav className="flex justify-center bg-black text-white pb-6 pt-8 relative">
      <Link href="/products" className="text-md font-bold text-[1.2rem]">
        Threaded
      </Link>
      <SearchInput />
      <div className="flex items-center gap-x-8">
        <Link href="/wishlist">
          <Heart />
        </Link>
        <Cart />
        <ProfileIcon user={user} />
      </div>
    </nav>
  );
}
