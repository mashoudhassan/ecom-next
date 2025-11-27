"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCardStore } from "@/store/card-store";
import Link from "next/dist/client/link";
import React from "react";
import Stripe from "stripe";
import { checkoutAction } from "./checkout-action";

interface Props {
  products: Stripe.Product;
}

const CheckoutPage = () => {
  const { items, getTotalPrice, removeItem, addItem } = useCardStore();
  const totalPrice = getTotalPrice();

  if (items.length > 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Checkout</h1>
            <p className="text-gray-600">
              Review your order and proceed to payment
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Order Summary */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-0">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-lg">
                  <CardTitle className="text-xl font-semibold">
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {items.map((item, key) => (
                      <li
                        key={key}
                        className="flex items-center justify-between py-4 border-b border-gray-200 last:border-b-0"
                      >
                        {/* Product Info */}
                        <div className="flex-1">
                          <span className="font-semibold text-gray-900 block">
                            {item.name}
                          </span>
                          <span className="text-lg font-bold text-green-600">
                            ${((item.price * item.quantity) / 100).toFixed(2)}
                          </span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2">
                          <Button
                            onClick={() => removeItem(item.id)}
                            variant="outline"
                            className="h-8 w-8 p-0 rounded-full hover:bg-red-50 hover:text-red-600 border-red-200"
                          >
                            -
                          </Button>
                          <Button className="w-8 bg-transparent hover:bg-transparent text-center font-semibold text-gray-900">
                            {item.quantity}
                          </Button>
                          <Button
                            onClick={() => addItem({ ...item, quantity: 1 })}
                            variant="outline"
                            className="h-8 w-8 p-0 rounded-full hover:bg-green-50 hover:text-green-600 border-green-200"
                          >
                            +
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Total */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-semibold text-gray-900">
                        Total:
                      </span>
                      <span className="text-2xl font-bold text-green-600">
                        ${(totalPrice / 100).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Payment Section */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg border-0 sticky top-8">
                <CardHeader className="bg-gray-50 rounded-t-lg">
                  <CardTitle className="text-lg font-semibold">
                    Complete Purchase
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <form action={checkoutAction} className="space-y-4">
                    <input
                      type="hidden"
                      name="items"
                      value={JSON.stringify(items)}
                    />
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Email
                      </label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">
                        Card Details
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">
                          Expiry
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">
                          CVC
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 px-6 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      Pay ${(totalPrice / 100).toFixed(2)}
                    </Button>
                  </form>

                  {/* Security Notice */}
                  <div className="mt-4 text-center">
                    <div className="flex items-center justify-center text-gray-500 text-sm">
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Secure SSL encryption
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Empty Cart State
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-gray-600 mb-6">
            Looks like you haven't added any items to your cart yet.
          </p>
          <Link href="/products">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Continue Shopping
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
