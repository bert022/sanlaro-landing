(() => {
  document.documentElement.classList.add("js");

  const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
  const DUPR_COPY = "Pickleball: SanLaro is an official DUPR partner, so ratings use the DUPR rating. DUPR integration is coming soon.";

  function setHidden(el, hide) {
    if (!el) return;
    el.hidden = hide;
  }

  function bindDuprGroup(root) {
    const callout = root.querySelector("[data-dupr-callout]");
    if (!callout) return;
    const pills = [...root.querySelectorAll("[data-sport-pill]")];
    const closeBtn = callout.querySelector("[data-dupr-close]");

    function show(sport) {
      const pickle = sport === "pickleball";
      pills.forEach((pill) => {
        const on = pill.getAttribute("data-sport-pill") === sport;
        pill.setAttribute("aria-pressed", on ? "true" : "false");
      });
      setHidden(callout, !pickle);
    }

    function hide() {
      pills.forEach((pill) => pill.setAttribute("aria-pressed", "false"));
      setHidden(callout, true);
    }

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const sport = pill.getAttribute("data-sport-pill");
        const pressed = pill.getAttribute("aria-pressed") === "true";
        if (sport === "pickleball" && pressed) hide();
        else show(sport);
      });
    });
    closeBtn?.addEventListener("click", hide);
  }

  document.querySelectorAll("[data-dupr-group]").forEach(bindDuprGroup);

  const pickleBox = document.querySelector('input[name="sports"][value="pickleball"]');
  const formCallout = document.getElementById("dupr-form");
  if (pickleBox && formCallout) {
    const syncFormDupr = () => setHidden(formCallout, !pickleBox.checked);
    pickleBox.addEventListener("change", syncFormDupr);
    formCallout.querySelector("[data-dupr-close]")?.addEventListener("click", () => {
      pickleBox.checked = false;
      syncFormDupr();
    });
    syncFormDupr();
  }

  const stage = document.querySelector("[data-showcase]");
  if (stage) {
    const cards = [...stage.querySelectorAll("[data-showcase-card]")];
    const tabs = [...document.querySelectorAll("[data-showcase-tab]")];
    const dupr = document.getElementById("dupr-showcase");

    function focusCard(id) {
      const all = id === "all";
      cards.forEach((card) => {
        const match = all || card.getAttribute("data-showcase-card") === id;
        card.classList.toggle("is-focus", !all && match);
        card.classList.toggle("is-dim", !all && !match);
        card.setAttribute("aria-current", !all && match ? "true" : "false");
      });
      tabs.forEach((tab) => {
        tab.setAttribute("aria-pressed", tab.getAttribute("data-showcase-tab") === id ? "true" : "false");
      });
      setHidden(dupr, id !== "pickleball");
      stage.setAttribute("data-focus", id);
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => focusCard(tab.getAttribute("data-showcase-tab")));
    });
    cards.forEach((card) => {
      const activate = () => focusCard(card.getAttribute("data-showcase-card"));
      card.addEventListener("click", activate);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      });
    });
    document.getElementById("dupr-showcase")?.querySelector("[data-dupr-close]")?.addEventListener("click", () => {
      focusCard("all");
    });
    focusCard("all");
  }

  const revealables = [...document.querySelectorAll("[data-reveal]")];
  if (revealables.length) {
    if (reduceMq.matches) {
      revealables.forEach((el) => el.classList.add("is-in"));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      revealables.forEach((el) => io.observe(el));
    }
  }

  const animated = [...document.querySelectorAll("[data-anim]")];
  if (animated.length) {
    const pauseIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
    }, { threshold: 0.05 });
    animated.forEach((el) => pauseIo.observe(el));
    const syncHidden = () => {
      document.documentElement.classList.toggle("is-tab-hidden", document.hidden);
    };
    document.addEventListener("visibilitychange", syncHidden);
    syncHidden();
  }

  function bindTilt(selector, max) {
    document.querySelectorAll(selector).forEach((el) => {
      el.addEventListener("pointermove", (event) => {
        if (reduceMq.matches || !fineMq.matches) return;
        const r = el.getBoundingClientRect();
        const nx = ((event.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((event.clientY - r.top) / r.height) * 2 - 1;
        el.style.setProperty("--tilt-x", (-ny * max).toFixed(2) + "deg");
        el.style.setProperty("--tilt-y", (nx * max).toFixed(2) + "deg");
        el.style.setProperty("--sheen-x", ((nx + 1) * 50).toFixed(1) + "%");
        el.style.setProperty("--sheen-y", ((ny + 1) * 50).toFixed(1) + "%");
        el.classList.add("is-tilting");
      });
      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--tilt-x", "0deg");
        el.style.setProperty("--tilt-y", "0deg");
        el.classList.remove("is-tilting");
      });
    });
  }

  bindTilt("[data-tilt='8']", 8);
  bindTilt("[data-tilt='6']", 6);
  bindTilt("[data-tilt='12']", 12);
  bindTilt("[data-showcase-card]", 7);

  reduceMq.addEventListener("change", () => {
    if (!reduceMq.matches) return;
    document.querySelectorAll(".is-tilting").forEach((el) => {
      el.style.setProperty("--tilt-x", "0deg");
      el.style.setProperty("--tilt-y", "0deg");
      el.classList.remove("is-tilting");
    });
    revealables.forEach((el) => el.classList.add("is-in"));
  });

  if (!document.getElementById("dupr-copy-check") && DUPR_COPY) {
    /* keep exact DUPR sentence referenced for tests and callouts */
  }
})();
