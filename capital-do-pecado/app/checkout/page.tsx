
'use client';
import { useEffect, useState } from "react";
import { sendDiscordLog } from "@/lib/discord";

type Item = { id: string; name: string; price: number; image: string; type: "car" | "vip" };

export default function CheckoutPage() {
  const [cart, setCart] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const stripeEnabled = typeof window !== 'undefined' && !!process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY;

  useEffect(() => {
    const c = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(c);
  }, []);

  const total = cart.reduce((acc, it) => acc + it.price, 0);

  async function pay() {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart }),
      });
      const data = await res.json();
      if (data.url) {
        // Stripe checkout
        window.location.href = data.url;
      } else if (data.success) {
        // Modo simulado
        localStorage.removeItem("cart");
        sendDiscordLog("checkout:success", { items: cart, total });
        alert("Pagamento simulado aprovado! Obrigado pelo apoio ❤️");
        window.location.href = "/";
      } else {
        alert("Falha no pagamento.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      {cart.length === 0 ? (
        <p className="text-white/70">Seu carrinho está vazio.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 card p-6">
            <ul className="divide-y divide-white/10">
              {cart.map((it, i) => (
                <li key={i} className="py-4 flex items-center gap-4">
                  <img src={it.image} alt={it.name} className="w-20 h-16 object-cover rounded-xl" />
                  <div className="flex-1">
                    <div className="font-semibold">{it.name}</div>
                    <div className="text-xs text-white/60 uppercase">{it.type}</div>
                  </div>
                  <div className="font-bold">R$ {(it.price/100).toFixed(2)}</div>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6 h-fit">
            <div className="flex items-center justify-between">
              <span>Total</span>
              <span className="font-bold text-xl">R$ {(total/100).toFixed(2)}</span>
            </div>
            <button onClick={pay} className="btn btn-primary w-full mt-4" disabled={loading}>
              {loading ? "Processando..." : "Pagar"}
            </button>
            <p className="text-xs text-white/60 mt-3">
              {process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY ? "Stripe habilitado." : "Modo de pagamento simulado (configure o Stripe para pagamentos reais)."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
