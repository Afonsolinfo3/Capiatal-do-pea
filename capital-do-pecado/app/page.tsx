
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <section>
      <div className="container py-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="badge">Cidade RP</span>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-3">
            Capital do Pecado
          </h1>
          <p className="text-white/80 mt-4">
            Seu hub oficial para comprar carros, assinar VIPs, conhecer regras e apoiar a cidade.
          </p>
          <div className="mt-6 flex gap-3">
            <Link className="btn btn-primary" href="/loja">Ver Carros</Link>
            <Link className="btn btn-outline" href="/vips">Planos VIP</Link>
          </div>
        </div>
        <div className="relative h-64 md:h-80">
          <Image src="/images/hero.jpg" alt="Hero" fill className="object-cover rounded-2xl border border-white/10" />
        </div>
      </div>
      <div className="container pb-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Compra Segura", desc: "Integração com Stripe (opcional) ou modo teste."},
            { title: "Logs no Discord", desc: "Receba eventos e registros via webhook."},
            { title: "Configuração Simples", desc: "Edite VIPs, Carros e Regras em arquivos."},
          ].map((f, i) => (
            <div key={i} className="card p-6">
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="text-white/70 mt-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
