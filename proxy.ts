import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  matcher: [
    // "/((?!^$|^products$|^product-details$|api|_next/static|_next/image|.*\\.png$).*)", old one
    "/((?!$|products$|product-details$|api|_next/static|_next/image|.*\\.png$).*)",
  ],
};
