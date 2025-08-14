
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return NextResponse.json({ ok: false, error: "DISCORD_WEBHOOK_URL não definido" }, { status: 400 });

  const content = `**${body.event || "evento"}**\n\n\`\`\`json\n${JSON.stringify(body.payload || {}, null, 2)}\n\`\`\``;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  return NextResponse.json({ ok: res.ok });
}
