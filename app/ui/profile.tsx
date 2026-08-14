import Link from "next/link";
import LogoutButton from "./login/logout-button";
import { User } from "next-auth";

export interface UserInfo {
  user:
    | ({
        id: string;
        cartId: string;
      } & User)
    | undefined;
}
export default function Profile({ user }: UserInfo) {
  const navlinks = [
    { href: "/account", text: "Account Info" },
    { href: "/orders", text: "Orders" },
    { href: "/wishlist", text: "Wishlist" },
    { href: "/help-centre", text: "Help Centre" },
  ];

  return (
    <div className="grid gap-y-4 pl-7 py-6">
      <h2 className="pt-3">Hi {user?.name?.split(" ")[0]}</h2>
      {navlinks.map((link, index) => {
        return (
          <Link href={link.href} key={index} className="hover:text-gray-700">
            {link.text}
          </Link>
        );
      })}
      <LogoutButton />
    </div>
  );
}
