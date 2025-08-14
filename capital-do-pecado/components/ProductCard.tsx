
'use client';
import { sendDiscordLog } from "@/lib/discord";
import { useState } from "react";

type Props = {
  id: string;
  name: string;
  price: number;
  image: string;
  specs?: string[];
};

export default function ProductCard({ id, name, price, image, specs }: Props) {
  const [adding, setAdding] = useState(false);
  function addToCart() {
    setAdding(true);
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ id, name, price, image, type: "car" });
    localStorage.setItem("cart", JSON.stringify(cart));
    sendDiscordLog("cart:add", { id, name, price });
    setTimeout(() => setAdding(false), 500);
  }
  return (
    <div className="card overflow-hidden">
      <img src={image} alt={name} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        {specs && <ul className="text-sm text-white/70 mt-1 list-disc list-inside">
          {specs.map((s, i) => <li key={i}>{s}</li>)}
        </ul>}
        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-xl">R$ {(price/100).toFixed(2)}</span>
          <button onClick={addToCart} className="btn btn-primary" disabled={adding}>
            {adding ? "Adicionando..." : "Adicionar"}
          </button>
        </div>
      </div>
    </div>
  );
}
