
import { rules } from "@/lib/rules";

export default function RegrasPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-6">Regras da Cidade</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {rules.map((group, i) => (
          <div key={i} className="card p-6">
            <h3 className="text-xl font-semibold">{group.title}</h3>
            <ul className="list-disc list-inside text-white/80 mt-3 space-y-1">
              {group.items.map((it, j) => <li key={j}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
