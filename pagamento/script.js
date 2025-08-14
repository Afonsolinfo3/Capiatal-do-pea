const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/SEU_ID/SEU_TOKEN";

function sendToDiscord(title, data) {
  const payload = {
    username: "Cidade RP Bot",
    embeds: [{
      title: title,
      color: 0xe50914,
      fields: Object.keys(data).map(k => ({ name: k, value: String(data[k]), inline: false })),
      timestamp: new Date()
    }]
  };

  fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }).catch(err => console.error("Erro ao enviar para Discord:", err));
}

function openPaymentModal(vipName, price, pixKey, pixQr, paymentLink) {
  document.getElementById("paymentTitle").innerText = `Pagamento - ${vipName}`;
  document.getElementById("paymentDescription").innerText = `Valor: ${price}`;
  document.getElementById("pixKey").innerText = pixKey;
  document.getElementById("pixQr").src = pixQr;
  document.getElementById("paymentLink").href = paymentLink;

  sendToDiscord("Novo pedido de VIP", { Pacote: vipName, Preço: price });

  document.getElementById("paymentModal").style.display = "block";
}

document.querySelector(".close").onclick = function() {
  document.getElementById("paymentModal").style.display = "none";
};
window.onclick = function(e) {
  if (e.target == document.getElementById("paymentModal")) {
    document.getElementById("paymentModal").style.display = "none";
  }
};
