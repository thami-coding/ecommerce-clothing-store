import Link from "next/link";
import LogoutButton from "./login/logout-button";
import { User } from "next-auth";


export default function Profile({ user }: { user: User }) {
 const navlinks = [
  { href: "/account", text: "Account Info" },
  { href: "/orders", text: "Orders" },
  { href: "/wishlist", text: "Wishlist" },
  { href: "/help-centre", text: "Help Centre" },
 ];

 return (
  <div className="grid gap-y-4 pl-7 py-6">
   <h2 className="mb-3 pt-3">Hi {user.name} !</h2>
   {navlinks.map((link, index) => {
    return (
     <Link
      href={link.href}
      key={index}
      className="hover:text-gray-700"
     >
     {link.text}
     </Link>
    );
   })}
   <LogoutButton />
  </div>
 )
}


