document.addEventListener("DOMContentLoaded", function() {

  // Simulação 1 - Link suspeito
  document.getElementById("btn1-click").addEventListener("click", function() {
    alert("Lembre-se: links suspeitos podem ser perigosos!");
  });
  document.getElementById("btn1-ignore").addEventListener("click", function() {
    alert("Parabéns! Você fez a coisa certa ao não clicar no link suspeito.");
  });

  // Simulação 2 - Email pedindo senha
  document.getElementById("btn2-click").addEventListener("click", function() {
    alert("Ops! Nunca digite sua senha em emails desconhecidos.");
  });
  document.getElementById("btn2-ignore").addEventListener("click", function() {
    alert("Muito bem! Nunca forneça sua senha em emails suspeitos.");
  });

  // Simulação 3 - Prêmio
  document.getElementById("btn3-click").addEventListener("click", function() {
    alert("Cuidado! Popups prometendo prêmios geralmente são golpes.");
  });
  document.getElementById("btn3-ignore").addEventListener("click", function() {
    alert("Parabéns! Você evitou clicar em um popup suspeito.");
  });

  // Simulação 4 - Conta bancária
  document.getElementById("btn4-click").addEventListener("click", function() {
    alert("Ops! Melhor evitar links que pedem dados bancários.");
  });
  document.getElementById("btn4-ignore").addEventListener("click", function() {
    alert("Parabéns! Você denunciou a mensagem suspeita corretamente.");
  });

});