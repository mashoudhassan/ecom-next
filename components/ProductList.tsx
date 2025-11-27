"use client";

import React from "react";
import { Stripe } from "stripe";
import ProductCard from "./ProductCard";

interface Props {
  products: Stripe.Product[];
}

const ProductList = ({ products }: Props) => {
  const [searchTerm, setSearchTerm] = React.useState<string>("");

  return (
    <div>
      <div className="min-h-screen bg-white">
        {/* Search Bar */}
        <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10 flex">
          <div className="max-w-7xl w-100 mx-auto">
            <div className="relative w-full max-w-md">
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid - Your ProductCard remains exactly as is */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((product) =>
              searchTerm === "" ||
              product.description?.toLowerCase().includes(searchTerm.toLowerCase())
              ||
              product.name.toLowerCase().includes(searchTerm.toLowerCase()) ? (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ) : null
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
