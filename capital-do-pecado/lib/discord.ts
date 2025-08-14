
export async function sendDiscordLog(event: string, payload?: any) {
  try {
    const res = await fetch("/api/log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, payload }),
    });
    return await res.json();
  } catch (e) {
    console.error("Falha ao enviar log:", e);
  }
}
