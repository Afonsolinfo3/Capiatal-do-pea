
# Capital do Pecado — Site RP (Next.js + Vercel)

Site profissional para sua cidade RP: vitrine de **Carros**, planos **VIP**, página de **Regras**, **Checkout** com modo de **teste** (simulado) e integração para **logs no Discord** via webhook.

---

## Como usar (local)

1) **Pré-requisitos**: Node 18+ e PNPM ou NPM.
2) Instale dependências:
   ```bash
   npm install
   # ou pnpm install
   ```
3) Copie `.env.example` para `.env.local` e ajuste os valores.
4) Rode em desenvolvimento:
   ```bash
   npm run dev
   ```
5) Abra: http://localhost:3000

---

## Deploy na Vercel

1) Crie um novo projeto e importe este repositório.
2) Em **Settings → Environment Variables**, defina as variáveis do seu `.env.local`.
3) Deploy.

---

## Pagamentos

O projeto vem com **Stripe** pronto para configurar, porém opcional.

- Se **STRIPE_SECRET_KEY** ou **NEXT_PUBLIC_STRIPE_PUBLIC_KEY** estiverem vazios, o **Modo Teste** é ativado e o pagamento é **simulado** no próprio site.
- Para pagamentos reais:
  1. Crie conta no Stripe e habilite o modo test/live.
  2. Defina as variáveis no `.env.local` e na Vercel.
  3. Ajuste os preços dos VIPs/Carros no arquivo `lib/pricing.ts` (IDs de preço do Stripe).
  4. No Stripe CLI (opcional para testes de webhook):
     ```bash
     stripe listen --forward-to localhost:3000/api/stripe/webhook
     ```

Endpoints relacionados:
- `POST /api/checkout` — cria sessão de checkout (Stripe se configurado; caso contrário simula).
- `POST /api/stripe/webhook` — recebe webhooks do Stripe (se configurado).

---

## Logs no Discord

Defina `DISCORD_WEBHOOK_URL` no `.env.local`. O servidor expõe:
- `POST /api/log` — recebe um JSON `{ event: string, payload?: any }` e envia no webhook.
O site também envia logs automáticos de ações-chave (ex.: tentativa de compra).

---

## Estrutura

- `app/` — rotas (App Router)
- `components/` — componentes UI reutilizáveis
- `lib/` — dados mock (carros, VIPs, regras) e helpers
- `public/` — imagens (substitua `logo.png` e as fotos por suas logos reais)
- `app/api/*` — rotas serverless (checkout, webhook Stripe, log Discord)

---

## Substituir logos e imagens

Coloque suas logos/fotos em `public/images/`:
- `logo.png` — cabeçalho e favicon base (ajuste se quiser SVG)
- `hero.jpg` — imagem grande da home
- `cars/*` — fotos de veículos
- `vips/*` — imagens dos planos

---

## Como dividir/mesclar os dois ZIPs

Você recebeu **2 arquivos ZIP**. Para montar o projeto:

1) Descompacte **ambos** zips **na mesma pasta de destino**, confirmando **substituir/mesclar** quando solicitado.
2) A pasta final deve se chamar `capital-do-pecado` e conter todos os diretórios listados em **Estrutura**.

Pronto para abrir no VS Code, rodar local e fazer deploy na Vercel.
