import Stripe from "stripe";
// Add error handling for missing environment variable
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not defined in environment variables");
}
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);