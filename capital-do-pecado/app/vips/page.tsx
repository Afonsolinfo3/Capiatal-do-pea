
import VipCard from "@/components/VipCard";
import { vipPlans } from "@/lib/vips";

export default function VipsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-6">Planos VIP</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {vipPlans.map(v => (
          <VipCard key={v.id} {...v} />
        ))}
      </div>
    </div>
  );
}
