(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("za-theme") || "dark";
  root.setAttribute("data-theme", saved);

  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("za-theme", next);
    });
  }

  const navList = document.getElementById("navList");
  const mobileToggle = document.getElementById("mobileToggle");
  if (mobileToggle && navList) {
    mobileToggle.addEventListener("click", () => navList.classList.toggle("open"));
  }

  const modal = document.getElementById("quoteModal");
  document.querySelectorAll("[data-open-quote]").forEach((btn) => {
    btn.addEventListener("click", () => modal && modal.classList.add("open"));
  });
  const closeModal = document.getElementById("closeQuoteModal");
  if (closeModal && modal) {
    closeModal.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
  }

  // Basic casual copy deterrents (rendered browser code cannot be 100% hidden)
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && ["u", "s", "c"].includes(e.key.toLowerCase())) {
      e.preventDefault();
    }
  });

  const canvas = document.getElementById("threadCanvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let t = 0;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    (function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = root.getAttribute("data-theme") === "dark" ? "rgba(201,168,106,.22)" : "rgba(138,106,46,.18)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        for (let x = 0; x <= canvas.width; x += 32) {
          const y = canvas.height * 0.25 + i * 120 + Math.sin(x * 0.004 + t + i) * 24;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      t += 0.008;
      requestAnimationFrame(draw);
    })();
  }
})();
