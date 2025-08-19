"use client";

import { useProducts } from "@/hooks/useproduct";
import ProductCard from "./ProductCard";

export default function Products() {
  const { products, loading } = useProducts();

  if (loading) return <p>Loading products...</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
