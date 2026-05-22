import { notFound } from "next/navigation";
import { getProductBySlug } from "@/data/products";
import { ProductDetailsClient } from "@/components/product-details-client";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailsClient product={product} />;
}
