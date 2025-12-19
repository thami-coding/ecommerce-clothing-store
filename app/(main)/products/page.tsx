import { fetchCategories, fetchDepartments } from "@/app/lib/data";
import Departments from "@/app/ui/departments";
import Filters from "@/app/ui/filters";
import Products from "@/app/ui/products";
import { Suspense } from "react";

export default async function Page(props: {
 searchParams?: Promise<{
  query?: string;
  page?: string;
  sort?: string;
  price?: string;
  category_id?: string;
 }>;
}) {
 const searchParams = await props.searchParams;
 const [departments, categories] = await Promise.all([
  fetchDepartments(),
  fetchCategories(),
 ]);


 return (
  <main>
   <Departments departments={departments} />
   <div className="flex pt-40">
    <Filters categories={categories} departments={departments} />
    <Suspense fallback={<div>Loading...</div>}>
     <Products searchParams={searchParams} />
    </Suspense>
   </div>
  </main>

 );
}
