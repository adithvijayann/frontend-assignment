"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function RecentlyViewed() {
  const [recentProducts, setRecentProducts] = useState([]);

  useEffect(() => {
    // Get from localStorage
    const stored = JSON.parse(localStorage.getItem("recentlyViewed") || "[]");
    setRecentProducts(stored);
  }, []);

  if (recentProducts.length === 0) {
    return null; // nothing to show
  }

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Recently Viewed</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recentProducts.map((p) => (
          <Link key={p.id} href={`/products/${p.id}`}>
            <div className="border rounded-lg p-4 shadow hover:shadow-lg transition cursor-pointer">
              <Image
                src={p.imageUrl}
                alt={p.name}
                width={200}
                height={150}
                className="w-full h-40 object-cover rounded"
              />
              <h3 className="text-lg font-semibold mt-2">{p.name}</h3>
              <p className="text-gray-600">${p.price.toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
