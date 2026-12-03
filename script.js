"use strict";
document.querySelectorAll("[data-hex]").forEach((button) => {
  button.addEventListener("click", async() => {
    const hex = button.dataset.hex;
    const status = document.getElementById("copy-status");
    try {
      if(!navigator.clipboard || !window.isSecureContext) throw new Error("clipboard-unavailable");
      await navigator.clipboard.writeText(hex);
      status.textContent = hex + " copiado para a área de transferência.";
      button.title = "Copiado: " + hex;
    } catch {
      status.textContent = "Não foi possível copiar automaticamente. Código: " + hex;
      button.title = hex;
    }
  });
});