
/**
 * Mapear IDs dos produtos ao Stripe (opcional).
 * Se 'stripePriceId' estiver vazio, o checkout usará modo teste/simulado.
 */
export const productPricing: Record<string, { stripePriceId?: string }> = {
  "car-gtx": { stripePriceId: "" },
  "car-street": { stripePriceId: "" },
  "car-compact": { stripePriceId: "" },
  "vip-bronze": { stripePriceId: "" },
  "vip-ouro": { stripePriceId: "" },
};
