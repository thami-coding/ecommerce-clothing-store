import { auth } from "@/auth";
import ShippingDetails from "../ui/shipping-details";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await auth();
  if (!session) redirect("/login");
  
  return <ShippingDetails />;
}
