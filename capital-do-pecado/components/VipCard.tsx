
'use client';
import { sendDiscordLog } from "@/lib/discord";

type Props = {
  id: string;
  name: string;
  monthlyPrice: number;
  perks: string[];
  image: string;
};

export default function VipCard({ id, name, monthlyPrice, perks, image }: Props) {
  function addToCart() {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    cart.push({ id, name, price: monthlyPrice, image, type: "vip" });
    localStorage.setItem("cart", JSON.stringify(cart));
    sendDiscordLog("cart:add", { id, name, price: monthlyPrice });
  }
  return (
    <div className="card overflow-hidden">
      <img src={image} alt={name} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <ul className="text-sm text-white/70 mt-2 list-disc list-inside">
          {perks.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-xl">R$ {(monthlyPrice/100).toFixed(2)}/mês</span>
          <button onClick={addToCart} className="btn btn-primary">Adicionar</button>
        </div>
      </div>
    </div>
  );
}
