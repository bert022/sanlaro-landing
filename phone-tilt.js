(() => {
  const cards = document.querySelectorAll("[data-phone-card]");
  if (!cards.length) return;
  const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const coarseMq = window.matchMedia("(pointer: coarse)");

  function setTilt(card, rx, ry, hovering) {
    card.style.setProperty("--rx", rx.toFixed(2) + "deg");
    card.style.setProperty("--ry", ry.toFixed(2) + "deg");
    card.style.setProperty("--sheen", (115 + ry * 2).toFixed(1) + "deg");
    card.classList.toggle("is-tilting", hovering);
  }

  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      if (reduceMq.matches || coarseMq.matches) return;
      const r = card.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      setTilt(card, -ny * 12, nx * 16, true);
    });
    card.addEventListener("pointerleave", () => setTilt(card, 0, 0, false));
  });

  reduceMq.addEventListener("change", () => {
    if (reduceMq.matches) cards.forEach((card) => setTilt(card, 0, 0, false));
  });
})();
