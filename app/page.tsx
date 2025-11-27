import Carousel from '@/components/Carousel';
import { Button } from '@/components/ui/button';
import { stripe } from '@/utils/stripe'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

const Home = async () => {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5
  });
  
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Welcome to My{" "}
                <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Ecommerce Store
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Discover the latest products at the best prices. Quality meets
                affordability in every purchase.
              </p>
              <div className="pt-4">
                <Button
                  asChild
                  variant="default"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Link href="/products">Shop Now</Link>
                </Button>
              </div>
            </div>

            {/* Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 bg-linear-to-r from-blue-400 to-purple-400 rounded-2xl blur-lg opacity-30"></div>
                <Image
                  alt="Banner Image"
                  width={450}
                  height={450}
                  src={products.data[0].images[0]}
                  className="relative rounded-xl shadow-2xl object-cover w-full max-w-md lg:max-w-lg transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Products
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Check out our most popular items loved by customers
            </p>
          </div>
          <Carousel products={products.data}/>
        </div>
      </section>
    </div>
  );
}

export default Home
