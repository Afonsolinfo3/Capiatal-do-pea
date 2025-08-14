
export type VipPlan = {
  id: string;
  name: string;
  monthlyPrice: number; // BRL cents
  perks: string[];
  image: string;
};

export const vipPlans: VipPlan[] = [
  { id: "vip-bronze", name: "Bronze", monthlyPrice: 1990, image: "/images/vips/vip1.jpg", perks: [
    "Tag VIP no Discord",
    "Fila preferencial",
    "Kit inicial"
  ]},
  { id: "vip-ouro", name: "Ouro", monthlyPrice: 4990, image: "/images/vips/vip2.jpg", perks: [
    "Todos os benefícios do Bronze",
    "Vagas exclusivas em eventos",
    "Bônus semanal in-game"
  ]},
];
