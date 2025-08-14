
import ProductCard from "@/components/ProductCard";
import { cars } from "@/lib/cars";

export default function LojaPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-6">Carros</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cars.map(c => (
          <ProductCard key={c.id} {...c} />
        ))}
      </div>
    </div>
  );
}
