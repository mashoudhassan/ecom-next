import ProductDetail from '@/components/ProductDetail';
import { stripe } from '@/utils/stripe';
import React from 'react'

const ProductPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const product = await stripe.products.retrieve(id, {
    expand: ["default_price"],
  })
  return (
    <ProductDetail product={{...product}}/>
  )
}

export default ProductPage
