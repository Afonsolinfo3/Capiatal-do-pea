// Navegação mobile
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
btnMenu?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btnMenu.setAttribute('aria-expanded', String(open));
});

// Simulação de métricas locais (sem APIs externas)
const onlineEl = document.getElementById('stat-online');
const pingEl = document.getElementById('stat-ping');
const wlEl = document.getElementById('stat-whitelist');

function randomRange(min, max){ return Math.floor(Math.random()*(max-min+1))+min; }

function updateStats(){
  if(onlineEl) onlineEl.textContent = String(randomRange(45, 120));
  if(pingEl) pingEl.textContent = String(randomRange(20, 85));
  if(wlEl){
  wlEl.textContent = 'Aberta';
  wlEl.style.color = '#e50914';
}

}
updateStats();
setInterval(updateStats, 60000);

// Formulário (validação simples e feedback local)
const form = document.getElementById('form-contato');
const statusEl = document.getElementById('form-status');
form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = new FormData(form);
  const nome = String(data.get('nome')||'').trim();
  const email = String(data.get('email')||'').trim();
  const msg = String(data.get('mensagem')||'').trim();
  if(!nome || !email || !msg){
    statusEl.textContent = 'Preencha todos os campos.';
    return;
  }
  statusEl.textContent = 'Mensagem enviada! (exemplo local)';
  form.reset();
  setTimeout(()=> statusEl.textContent = '', 4000);
});

// Ano no rodapé
document.getElementById('ano').textContent = String(new Date().getFullYear());


// =========================
// Discord "DB" via Webhook
// =========================
const DISCORD_WEBHOOK_URL = "https://discordapp.com/api/webhooks/1405341706601103460/COBg0rGHhDgHy6hW-dcTZY6cg3awVpIggQAe_tp0JFkhC92o7o_6bizTc1r5F8hB37xz"; // troque aqui
const ENABLE_ANALYTICS = false; // true = envia logs de visitas/cliques

function sendToDiscord(title, data) {
  if(!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL.includes("SEU_ID")) {
    console.warn("Webhook do Discord não configurado.");
    return;
  }
  const embed = {
    title,
    color: 0xe50914,
    fields: Object.keys(data).map(k => ({
      name: k,
      value: String(data[k]).slice(0, 1000) || "-",
      inline: false
    })),
    timestamp: new Date().toISOString()
  };
  fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "Cidade RP Bot", embeds: [embed] })
  }).catch(err => console.error("Erro ao enviar para Discord:", err));
}

// Log básico de visita (desative/ative em ENABLE_ANALYTICS)
if(ENABLE_ANALYTICS){
  try {
    sendToDiscord("Visita no site", {
      URL: location.href,
      UserAgent: navigator.userAgent
    });
  } catch(e){}
}

// Integração: formulário de contato
if(form){
  form.addEventListener('submit', ()=>{
    try{
      sendToDiscord("Novo formulário de contato", {
        Nome: form.nome?.value || "",
        Email: form.email?.value || "",
        Mensagem: form.mensagem?.value || ""
      });
    }catch(e){}
  });
}

// Integração: compras de VIP
document.querySelectorAll('.btn-buy-vip').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const pacote = btn.dataset.pacote || "VIP";
    const preco = btn.dataset.preco || "";
    const idDiscord = prompt("Digite seu ID do Discord (ex: Guilherme#1234):") || "não informado";
    const idCidade = prompt("Digite seu ID na cidade (ex: passaporte):") || "não informado";
    try{
      sendToDiscord("Pedido de VIP", {
        Pacote: pacote,
        Preco: preco,
        ID_Discord: idDiscord,
        ID_Cidade: idCidade,
        PagamentoURL: btn.getAttribute('href') || ""
      });
    }catch(e){}
    // segue para o link de pagamento (o clique continua normal)
  });
});

// Integração: compras de Carros VIP
document.querySelectorAll('.btn-buy-car').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const carro = btn.dataset.carro || "Carro VIP";
    const preco = btn.dataset.preco || "";
    const idDiscord = prompt("Digite seu Nome como aparece no Pix! (ex: Guilherme Ferreira):") || "não informado";
    const idCidade = prompt("Digite seu ID na cidade (ex: passaporte):") || "não informado";
     const PagamentoURL = prompt("Efetue seu Pagamento AQUI! (https://link.mercadopago.com.br/capitaldopecado):") || "não informado";
    
    try{
      sendToDiscord("Pedido de Carro VIP", {
        Carro: carro,
        Preco: preco,
        Nome Pix: idDiscord,
        ID_Cidade: idCidade,
        PagamentoURL: btn.getAttribute('href') || "link.mercadopago.com.br/capitaldopecado"
      });
    }catch(e){}
  });
});
