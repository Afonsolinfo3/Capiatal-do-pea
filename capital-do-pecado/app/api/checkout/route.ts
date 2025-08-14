
import { NextRequest, NextResponse } from "next/server";
import { getStripe, isStripeEnabled } from "@/lib/stripe";
import { productPricing } from "@/lib/pricing";

export async function POST(req: NextRequest) {
  const { items } = await req.json();
  if (!items || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Carrinho vazio" }, { status: 400 });
  }

  // Stripe real se configurado
  if (isStripeEnabled()) {
    const stripe = getStripe();
    if (!stripe) return NextResponse.json({ error: "Stripe não configurado" }, { status: 400 });

    const line_items = items.map((it: any) => {
      const map = productPricing[it.id] || {};
      if (!map.stripePriceId) {
        throw new Error(`Defina stripePriceId para o produto ${it.id} em lib/pricing.ts`);
      }
      return { price: map.stripePriceId, quantity: 1 };
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/checkout?canceled=1`,
    });
    return NextResponse.json({ url: session.url });
  }

  // Modo simulado
  return NextResponse.json({ success: true });
}
