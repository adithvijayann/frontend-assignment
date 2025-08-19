"use client";

import { useState, useContext, useEffect } from "react";
import ProductDetails from "@/components/ProductDetails";
import RecentlyViewed from "@/components/RecentlyViewed";
import { CartContext } from "@/context/CartContext";

export default function ProductDetailsWrapper({ product }) {
  const { addToCart } = useContext(CartContext);

  // Default color is first variant
  const [selectedColor, setSelectedColor] = useState(
    product.variants[0]?.color || ""
  );
  const [selectedSize, setSelectedSize] = useState("");

  // Sizes depend on selected color
  const availableSizesForColor =
    product.variants.find((v) => v.color === selectedColor)?.sizes || [];

  // Reset size whenever color changes
  useEffect(() => {
    setSelectedSize("");
  }, [selectedColor]);

  // Save to Recently Viewed (last 3)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
    const updated = [
      product,
      ...stored.filter((p) => p.id !== product.id), // avoid duplicates
    ].slice(0, 3);
    localStorage.setItem("recentlyViewed", JSON.stringify(updated));
  }, [product]);

  const handleAddToCart = () => {
    if (!selectedColor) {
      alert("Please select a color.");
      return;
    }
    if (!selectedSize) {
      alert("Please select a size.");
      return;
    }
    addToCart(product, selectedColor, selectedSize);
  };

  return (
    <>
      <ProductDetails
        product={product}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorSelect={setSelectedColor}
        onSizeSelect={setSelectedSize}
        onAddToCart={handleAddToCart}
        availableSizesForColor={availableSizesForColor}
      />
      <RecentlyViewed />
    </>
  );
}
