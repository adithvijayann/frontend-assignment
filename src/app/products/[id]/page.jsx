"use client";

import { useParams } from "next/navigation";
import { useState, useEffect, useContext } from "react";
import { products } from "@/data/products";
import { CartContext } from "@/context/CartContext";
import ProductDetails from "@/components/ProductDetails";
import RecentlyViewed from "@/components/RecentlyViewed";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id.toString() === id);
  const { addToCart } = useContext(CartContext) || { addToCart: () => {} };

  const [selectedColor, setSelectedColor] = useState(
    product?.variants[0]?.color || null
  );
  const [selectedSize, setSelectedSize] = useState(null);

 
  useEffect(() => {
    if (product) {
      const stored = JSON.parse(localStorage.getItem("recentlyViewed") || "[]");

      
      const filtered = stored.filter((p) => p.id !== product.id);

    
      const updated = [product, ...filtered];

      
      const limited = updated.slice(0, 3);

      localStorage.setItem("recentlyViewed", JSON.stringify(limited));
    }
  }, [product]);

  if (!product) return <div>Product not found</div>;

  const availableSizesForColor =
    product.variants.find((v) => v.color === selectedColor)?.sizes || [];

  const handleAddToCart = () => {
    addToCart({
      ...product,
      selectedColor,
      selectedSize,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8">
        <ProductDetails
          product={product}
          selectedColor={selectedColor}
          selectedSize={selectedSize}
          onColorSelect={setSelectedColor}
          onSizeSelect={setSelectedSize}
          onAddToCart={handleAddToCart}
          availableSizesForColor={availableSizesForColor}
        />

        {/* ✅ Recently Viewed Section */}
        <RecentlyViewed />
      </main>
    </div>
  );
}

