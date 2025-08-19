"use client";

import { useState, useEffect } from "react";
import { products as staticProducts } from "@/data/products";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const cached = localStorage.getItem("products");
    const cacheTime = localStorage.getItem("products_cache_time");

    const now = Date.now();
    const cacheValid = cacheTime && now - parseInt(cacheTime, 10) < 5 * 60 * 1000; // 5 min

    if (cached && cacheValid) {
      setProducts(JSON.parse(cached));
      setLoading(false);
    } else {
      
      setProducts(staticProducts);

      
      localStorage.setItem("products", JSON.stringify(staticProducts));
      localStorage.setItem("products_cache_time", now.toString());

      setLoading(false);
    }
  }, []);

  return { products, loading };
}
