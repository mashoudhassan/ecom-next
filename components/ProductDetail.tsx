"use client";

import Image from 'next/image';
import React from 'react'
import Stripe from 'stripe'
import { Button } from './ui/button';
import { useCardStore } from '@/store/card-store';

interface Props {
  product: Stripe.Product;
}

const ProductDetail = ({ product }: Props) => {
  const { items, addItem, removeItem, clearCart, getTotalPrice } = useCardStore();
  const price = product.default_price as Stripe.Price;
  const onAddItem = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: price.unit_amount ? price.unit_amount : 0,
      description: product.description,
      imageUrl: product.images[0] || null,
      quantity: 1,
    })
  }
  const cardItem = items.find((item) => item.id === product.id);
  const quantity = cardItem ? cardItem.quantity : 0;
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="flex justify-center">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-4">
              <Image
                src={product.images[0]}
                alt={product.name}
                width={500}
                height={500}
                className="object-cover rounded-xl w-full max-w-md"
              />
              {/* Badge - Optional */}
              <div className="absolute top-6 left-6 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                New
              </div>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="flex flex-col justify-center space-y-6">
            {/* Product Name */}
            <h1 className="text-4xl font-bold text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Product Description */}
            <p className="text-lg text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Price */}
            <div className="flex items-center space-x-4">
              {price.unit_amount && (
                <p className="text-3xl font-bold text-green-600">
                  ${(price.unit_amount / 100).toFixed(2)}
                </p>
              )}
              <span className="text-sm text-gray-500 font-medium uppercase tracking-wide">
                {price.currency}
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center space-x-2 border border-gray-300 rounded-lg p-1">
                <Button
                  onClick={() => removeItem(product.id)}
                  variant="outline"
                  className="h-10 w-10 p-0 hover:bg-gray-100 transition-colors"
                >
                  -
                </Button>
                <span className="w-12 text-center font-semibold text-gray-900">
                  { quantity}
                </span>
                <Button
                  onClick={onAddItem}
                  variant="outline"
                  className="h-10 w-10 p-0 hover:bg-gray-100 transition-colors"
                >
                  +
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-4">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold text-lg transition-colors shadow-lg hover:shadow-xl">
                Add to Cart
              </Button>
              <Button
                variant="outline"
                className="flex-1 border-2 border-gray-300 hover:border-gray-400 py-3 px-6 rounded-lg font-semibold text-lg transition-colors"
              >
                Buy Now
              </Button>
            </div>

            {/* Additional Info */}
            <div className="border-t border-gray-200 pt-6 space-y-3">
              <div className="flex items-center text-gray-600">
                <svg
                  className="w-5 h-5 mr-3 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Free shipping on orders over $50
              </div>
              <div className="flex items-center text-gray-600">
                <svg
                  className="w-5 h-5 mr-3 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                30-day return policy
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail
