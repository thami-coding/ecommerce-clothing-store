import Product from "@/app/ui/product";
import Pagination from "./pagination";
import {  fetchPaginatedProducts } from "../lib/data";
export type ProductsProps =
  | {
    query?: string;
    page?: string;
    sort?: string;
    price?: string;
    category_id?: string;
    department_id?: string;
  }
  | undefined;


export default async function Products({
  searchParams,
}: {
  searchParams: ProductsProps;
}) {
  const { products, totalPages }= await fetchPaginatedProducts(searchParams);

  if (!products || products.length === 0) {
    return <p className="text-2xl ml-77">Sorry No products! "{searchParams?.query}"</p>
  }
  return (
    <div className="ml-77">

      <div className="flex flex-wrap gap-x-6 gap-y-10 pb-5">
        {products.map((product) => {
          return <Product key={product.id} product={product}  />;
        })}
      </div>
      <Pagination totalPages={totalPages} />
    </div>
  );
}
