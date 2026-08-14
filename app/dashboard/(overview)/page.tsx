import RecentActivity from "@/app/ui/RecentActivity";
import SalesRevenueChart from "@/app/ui/SalesRevenueChart";
import Sidebar from "@/app/ui/Sidebar";
import StatsCards from "@/app/ui/StatsCards";
import Topbar from "@/app/ui/Topbar";
import TopCategories from "@/app/ui/TopCategories";
import TopProducts from "@/app/ui/TopProducts";
import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/login"); //TODO refactor this guard
  if (!session.user) {
    //create 403 component
  }

  return (
    <div className="flex min-h-screen bg-zinc-50">
      <Sidebar />

      <main className="flex-1 space-y-5 p-6">
        <Topbar />
        <StatsCards />

        <div className="flex flex-col gap-5 lg:flex-row">
          <SalesRevenueChart />
          <TopCategories />
        </div>

        <div className="flex flex-col gap-5 lg:flex-row">
          <RecentActivity />
          <TopProducts />
        </div>
      </main>
    </div>
  );
}
