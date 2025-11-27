"use client"

import React, { useEffect } from 'react'
import Stripe from 'stripe'
import { Card, CardContent, CardTitle } from './ui/card'
import Image from 'next/image'

interface Props {
  products: Stripe.Product[]
}

const Carousel = ({ products }: Props) => {
  const [current, setCurrent] = React.useState<number>(0);
  useEffect(() => {
    const interval = setInterval(() => { 
      setCurrent((prev) => (prev + 1) % products.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [current])
  const currentProduct = products[current];

  const price = currentProduct.default_price as Stripe.Price;
  return (
    <Card className="group cursor-pointer overflow-hidden rounded-lg border border-gray-100 bg-white shadow-md transition-all duration-300 hover:shadow-lg hover:border-blue-200 p-0">
      {currentProduct.images[0] && currentProduct.images && (
        <div className="overflow-hidden h-65 relative">
          <CardContent className="p-0 h-full flex flex-col">
            <div className="relative h-45 flex-1">
              <Image
                src={currentProduct.images[0]}
                alt={currentProduct.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="p-3 bg-linear-to-t from-white to-gray-50">
              <CardTitle className="text-sm font-medium text-gray-900 line-clamp-2 mb-1">
                {currentProduct.name}
              </CardTitle>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-green-600">
                  ${(price.unit_amount! / 100).toFixed(2)}
                </span>
                <span className="text-xs text-gray-400 uppercase">
                  {price.currency}
                </span>
              </div>
            </div>
          </CardContent>
        </div>
      )}
    </Card>
  );
}

export default Carousel
