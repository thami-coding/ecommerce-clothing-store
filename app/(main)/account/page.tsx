import { updateProfileAction } from "@/app/lib/actions";
import { fetchUser } from "@/app/lib/data";
import ProfileForm from "@/app/ui/ProfileForm";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AccountPage() {
  const user = await fetchUser();
  const session = await auth();

  if (!session) redirect("/login");
  
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Account Details
          </h1>
        </div>

        <ProfileForm user={user} />
      </div>
    </div>
  );
}
