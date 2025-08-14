
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: process.env.NEXT_PUBLIC_SITE_NAME || "Capital do Pecado",
  description: "Cidade RP — venda de carros, VIPs e regras",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh flex flex-col">
        <header className="border-b border-white/10 sticky top-0 z-50 backdrop-blur bg-black/30">
          <div className="container py-3 flex items-center gap-6">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.svg" alt="Logo" width={140} height={32} />
            </Link>
            <nav className="flex gap-4 text-sm">
              <Link href="/loja" className="hover:underline">Carros</Link>
              <Link href="/vips" className="hover:underline">VIPs</Link>
              <Link href="/regras" className="hover:underline">Regras</Link>
            </nav>
            <div className="ml-auto flex gap-3">
              <Link href="/checkout" className="btn btn-primary">Checkout</Link>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10">
          <div className="container py-10 text-sm text-white/70">
            © {new Date().getFullYear()} {process.env.NEXT_PUBLIC_SITE_NAME || "Capital do Pecado"} — Todos os direitos reservados.
          </div>
        </footer>
      </body>
    </html>
  );
}
