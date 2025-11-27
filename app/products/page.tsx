import ProductList from "@/components/ProductList";
import { stripe } from "@/utils/stripe";
import React from "react";
import Stripe from "stripe";

const ProductsPage = async () => {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
  });

  return (
    <div>
      <ProductList products={products.data} />
    </div>
  );
};

export default ProductsPage;
