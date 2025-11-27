import Link from 'next/link';
import React from 'react'
import { Stripe } from 'stripe';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import Image from 'next/image';
import { Button } from './ui/button';

interface Props {
  product: Stripe.Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <Link href={`/products/${product.id}`}>
      <Card className="group cursor-pointer overflow-hidden rounded-lg border border-gray-100 bg-white transition-all duration-300 hover:border-blue-300 hover:shadow-lg p-0">
        <div className="relative h-40">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <CardHeader className="p-4 space-y-2">
          <CardTitle className="text-base font-medium text-gray-900 line-clamp-2 leading-tight">
            {product.name}
          </CardTitle>
          <CardContent className="p-0">
            {(product.default_price as Stripe.Price).unit_amount && (
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-green-600">
                  $
                  {(
                    (product.default_price as Stripe.Price).unit_amount! / 100
                  ).toFixed(2)}
                </span>
                <span className="text-xs text-gray-500 uppercase">
                  {(product.default_price as Stripe.Price).currency}
                </span>
              </div>
            )}
            <Button className='mt-8 w-full'>View Details</Button>
          </CardContent>
        </CardHeader>
      </Card>
    </Link>
  );
}

export default ProductCard
