import ProductDetails from "@/app/ui/product-details";

export default async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <section className="mt-10">
      <ProductDetails productId={id} />
    </section>
  );
}
