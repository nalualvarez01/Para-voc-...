const mensagens = [
  "Não foi sò um SIM, foi um... 💍",
      "Sim para os abraços, os risos e os domingos preguiçosos. ☕",
      "Sim para os planos, os sonhos e até as séries que você escolhe. 📺",
      "Sim para te amar todos os dias, mesmo quando você me estressa.😅",
      "Sim para as aventuras, as viagens e os passeios de mãos dadas. 🌍",
      "Sim para estarmos juntos nos momentos bons e ruins. 🤝",
      "Sim para nós. Para sempre. 💑"     
];

let index = 0;
const divMensagem = document.getElementById("mensagem");

function mostrarMensagem() {
  divMensagem.innerText = mensagens[index];
  index = (index + 1) % mensagens.length;
}

setInterval(mostrarMensagem, 4000);
mostrarMensagem();

// Corações flutuantes
function criarCoracao() {
  const coracao = document.createElement("div");
  coracao.classList.add("coracao");
  coracao.style.left = Math.random() * window.innerWidth + "px";
  coracao.style.top = window.innerHeight + "px";
  document.body.appendChild(coracao);

  setTimeout(() => {
    coracao.remove();
  }, 6000);
}

setInterval(criarCoracao, 300);

// Estrelas cadentes
function criarEstrela() {
  const estrela = document.createElement("div");
  estrela.classList.add("estrela");
  estrela.style.setProperty('--x', Math.random());
  document.body.appendChild(estrela);

  setTimeout(() => {
    estrela.remove();
  }, 4000);
}

setInterval(criarEstrela, 800);