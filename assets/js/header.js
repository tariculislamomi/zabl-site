(function () {
  if (!document.getElementById("zabl-shared-header-style")) {
    const style = document.createElement("style");
    style.id = "zabl-shared-header-style";
    style.textContent = `
      .zabl-header {
        position: fixed;
        top: 0; left: 0; right: 0;
        z-index: 1000;
        background: rgba(11, 12, 14, 0.88);
        backdrop-filter: blur(18px);
        -webkit-backdrop-filter: blur(18px);
        border-bottom: 1px solid var(--border, rgba(201, 168, 106, 0.18));
        font-family: var(--sans, 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif);
        transition: all 0.3s ease;
      }
      html[data-theme="light"] .zabl-header {
        background: rgba(247, 245, 240, 0.94);
      }
      .zabl-sub-header {
        background: rgba(11, 12, 14, 0.96);
        border-bottom: 1px solid var(--border, rgba(201, 168, 106, 0.18));
        font-size: 0.76rem;
        color: var(--text-muted, #9FA3AD);
      }
      html[data-theme="light"] .zabl-sub-header {
        background: rgba(239, 235, 226, 0.98);
      }
      .zabl-sub-inner {
        max-width: 1320px;
        margin: 0 auto;
        padding: 6px 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
      }
      .zabl-sub-inner::-webkit-scrollbar { display: none; }
      .zabl-support-group {
        display: flex;
        align-items: center;
        gap: 8px;
        white-space: nowrap;
        flex-shrink: 0;
      }
      .zabl-support-label { font-weight: 600; color: var(--text-main, #F5F2EB); }
      .zabl-sub-link {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        color: var(--gold-light, #E2C992);
        text-decoration: none;
        font-weight: 500;
        padding: 2px 5px;
        border-radius: 6px;
        white-space: nowrap;
        transition: color 0.2s ease, background 0.2s ease;
      }
      .zabl-sub-link:hover { color: var(--text-main, #F5F2EB); background: rgba(201, 168, 106, 0.16); }
      .zabl-sub-link.map-link { color: var(--text-muted, #9FA3AD); }
      .zabl-sub-link.map-link:hover { color: var(--gold-light, #E2C992); }
      .zabl-sub-sep { color: var(--border, rgba(201, 168, 106, 0.3)); }

      .zabl-nav-container {
        max-width: 1320px;
        margin: 0 auto;
        padding: 11px 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .zabl-brand { display: flex; align-items: center; text-decoration: none; flex-shrink: 0; }
      .zabl-brand img {
        height: 44px;
        width: auto;
        max-width: 180px;
        object-fit: contain;
        filter: drop-shadow(0 0 8px rgba(201,168,106,0.22));
      }

      .zabl-nav {
        display: flex;
        align-items: center;
        gap: 20px;
        flex-wrap: nowrap;
      }
      .zabl-nav-link {
        color: var(--text-main, #F5F2EB);
        text-decoration: none;
        font-size: 0.76rem;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 8px 0;
        white-space: nowrap;
        transition: color 0.2s ease;
      }
      .zabl-nav-link:hover, .zabl-nav-link.active { color: var(--gold, #C9A86A); }

      .zabl-dropdown { position: relative; }
      .zabl-drop-menu {
        position: absolute;
        top: 100%;
        left: 0;
        min-width: 220px;
        background: rgba(18, 20, 24, 0.98);
        backdrop-filter: blur(22px);
        border: 1px solid var(--border, rgba(201, 168, 106, 0.22));
        border-radius: 12px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transform: translateY(10px);
        transition: all 0.22s ease;
        box-shadow: 0 22px 50px rgba(0, 0, 0, 0.6);
      }
      html[data-theme="light"] .zabl-drop-menu { background: rgba(255, 255, 255, 0.98); }
      .zabl-dropdown:hover .zabl-drop-menu {
        opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0);
      }
      .zabl-drop-item {
        padding: 8px 12px;
        border-radius: 8px;
        color: var(--text-main, #F5F2EB);
        text-decoration: none;
        font-size: 0.82rem;
        transition: background 0.2s ease, color 0.2s ease;
      }
      .zabl-drop-item:hover { background: rgba(201, 168, 106, 0.16); color: var(--gold-light, #E2C992); }

      .zabl-mega-menu {
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%) translateY(12px);
        width: 650px;
        background: rgba(18, 20, 24, 0.98);
        backdrop-filter: blur(22px);
        border: 1px solid var(--border, rgba(201, 168, 106, 0.22));
        border-radius: 14px;
        padding: 20px;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
        transition: all 0.25s ease;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      }
      html[data-theme="light"] .zabl-mega-menu { background: rgba(255, 255, 255, 0.98); }
      .zabl-dropdown:hover .zabl-mega-menu {
        opacity: 1; visibility: visible; pointer-events: auto;
        transform: translateX(-50%) translateY(0);
      }
      .zabl-mega-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 7px 9px;
        border-radius: 8px;
        text-decoration: none;
        color: var(--text-main, #F5F2EB);
        font-size: 0.82rem;
        transition: background 0.2s ease, transform 0.2s ease;
      }
      .zabl-mega-item:hover { background: rgba(201, 168, 106, 0.16); transform: translateX(3px); color: var(--gold-light, #E2C992); }
      .zabl-mega-item img {
        width: 34px; height: 34px; border-radius: 6px; object-fit: cover;
        border: 1px solid rgba(201, 168, 106, 0.3);
      }

      .zabl-header-actions { display: flex; gap: 9px; align-items: center; flex-shrink: 0; }
      .zabl-btn-gold {
        background: linear-gradient(135deg, var(--gold, #C9A86A) 0%, #9E7D41 100%);
        color: #0B0C0E;
        border: none;
        padding: 9px 18px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        transition: transform 0.2s ease, box-shadow 0.25s ease;
      }
      html[data-theme="light"] .zabl-btn-gold { background: linear-gradient(135deg, #8A6A2E 0%, #74561F 100%); color: #FFFFFF; }
      .zabl-btn-gold:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(201, 168, 106, 0.35); }
      .zabl-btn-outline {
        background: transparent;
        color: var(--gold-light, #E2C992);
        border: 1px solid var(--gold, #C9A86A);
        padding: 8px 16px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        transition: all 0.2s ease;
      }
      .zabl-btn-outline:hover { background: rgba(201, 168, 106, 0.16); }

      .zabl-theme-btn, .zabl-menu-toggle {
        width: 38px; height: 38px; border-radius: 50%;
        display: inline-flex; align-items: center; justify-content: center;
        background: transparent; color: var(--gold-light, #E2C992);
        border: 1px solid var(--border, rgba(201, 168, 106, 0.28)); cursor: pointer;
      }
      .zabl-theme-btn:hover, .zabl-menu-toggle:hover { background: rgba(201, 168, 106, 0.16); border-color: var(--gold, #C9A86A); }
      .zabl-theme-btn .i-sun { display: none; }
      html[data-theme="light"] .zabl-theme-btn .i-sun { display: block; }
      html[data-theme="light"] .zabl-theme-btn .i-moon { display: none; }
      .zabl-menu-toggle { display: none; }
      .zabl-menu-toggle .i-close { display: none; }
      .zabl-menu-toggle.open .i-menu { display: none; }
      .zabl-menu-toggle.open .i-close { display: block; }

      .zabl-mobile-drawer {
        position: fixed; inset: 0; z-index: 999;
        background: rgba(11, 12, 14, 0.98);
        backdrop-filter: blur(22px);
        padding: 112px 22px 36px;
        display: flex; flex-direction: column; gap: 6px;
        overflow-y: auto;
        opacity: 0; visibility: hidden; pointer-events: none;
        transition: opacity 0.25s ease, visibility 0.25s ease;
      }
      html[data-theme="light"] .zabl-mobile-drawer { background: rgba(247, 245, 240, 0.98); }
      .zabl-mobile-drawer.open { opacity: 1; visibility: visible; pointer-events: auto; }
      .zabl-mobile-drawer .m-link {
        font-family: var(--serif, 'Cormorant Garamond', Georgia, serif);
        font-size: 1.55rem; color: var(--text-main, #F5F2EB);
        text-decoration: none; padding: 11px 0;
        border-bottom: 1px solid var(--border, rgba(201, 168, 106, 0.18));
      }
      .zabl-mobile-drawer .m-link:hover { color: var(--gold, #C9A86A); }

      /* Ensure page content clears the fixed header cleanly */
      body.zabl-has-fixed-header { padding-top: 102px !important; }
      body.zabl-has-fixed-header main { padding-top: 0 !important; }

      @media (max-width: 1080px) {
        .zabl-nav { display: none; }
        .zabl-header-actions .zabl-btn-outline { display: none; }
        .zabl-menu-toggle { display: inline-flex; }
      }
      @media (max-width: 640px) {
        .zabl-sub-header { display: none; }
        body.zabl-has-fixed-header { padding-top: 68px !important; }
        .zabl-nav-container { padding: 10px 16px; }
        .zabl-btn-gold { padding: 8px 14px; font-size: 0.7rem; }
      }
    `;
    document.head.appendChild(style);
  }

  const pageName = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const isActive = (f) => (pageName === f ? " active" : "");

  const headerHTML = `
    <header class="zabl-header" id="zablSiteHeader">
      <div class="zabl-sub-header">
        <div class="zabl-sub-inner">
          <div class="zabl-support-group">
            <span class="zabl-support-label">To Get any support :</span>
            <a href="tel:+8801711534035" class="zabl-sub-link">+8801711534035</a>
            <span class="zabl-sub-sep">|</span>
            <a href="tel:+8801717920828" class="zabl-sub-link">+880 1717 920 828</a>
          </div>
          <a href="https://maps.google.com/?q=House+%23+69+(3rd+Floor),+Road+%23+08,+Block+%23+D,+Niketon,+Gulshan-1,+Dhaka,+Bangladesh" target="_blank" rel="noopener noreferrer" class="zabl-sub-link map-link">
            House # 69 (3rd Floor), Road # 08, Block # D, Niketon, Gulshan-1, Dhaka, Bangladesh
          </a>
        </div>
      </div>

      <div class="zabl-nav-container">
        <a href="./index.html" class="zabl-brand" aria-label="Z. A Business Limited — Home">
          <img src="https://zablbd.com/uploads/header/logo_1733988898_5.png" alt="Z. A Business Limited Logo" />
        </a>

        <nav class="zabl-nav" aria-label="Primary Navigation">
          <a href="./index.html" class="zabl-nav-link${isActive('index.html')}">Home</a>
          <div class="zabl-dropdown">
            <a href="./about.html" class="zabl-nav-link${isActive('about.html') || isActive('why-zabl.html') || isActive('mission-vision.html') || isActive('managements.html') ? ' active' : ''}">About Us ▾</a>
            <div class="zabl-drop-menu">
              <a href="./about.html" class="zabl-drop-item">About Z. A Business Ltd.</a>
              <a href="./why-zabl.html" class="zabl-drop-item">Why Z. A Business Ltd.</a>
              <a href="./mission-vision.html" class="zabl-drop-item">Mission &amp; Vision</a>
              <a href="./managements.html" class="zabl-drop-item">Management Board</a>
            </div>
          </div>
          <div class="zabl-dropdown">
            <a href="./index.html#products" class="zabl-nav-link">Our Products ▾</a>
            <div class="zabl-mega-menu">
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/1.jpg" alt="Dawcard" />Dawcard</a>
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/5.jpg" alt="Elastic" />Elastic</a>
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/9.jpg" alt="Care Label" />Care Label</a>
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/13.jpg" alt="Hangtag" />Hangtag</a>
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/17.jpg" alt="Drawstring" />Drawstring</a>
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/product_1735381474_21.png" alt="Price Tag" />Price Tag</a>
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/30.jpg" alt="Woven Label" />Woven Label</a>
              <a href="./index.html#products" class="zabl-mega-item"><img src="https://zablbd.com/uploads/product/25.jpg" alt="Accessories" />Accessories</a>
              <a href="./managements.html" class="zabl-mega-item"><img src="https://zablbd.com/uploads/team/team_1734416501_1.jpg" alt="Management" />Management</a>
            </div>
          </div>
          <a href="./sustainability.html" class="zabl-nav-link${isActive('sustainability.html')}">Sustainability</a>
          <a href="./profile.html" class="zabl-nav-link${isActive('profile.html')}">Profile</a>
          <a href="./contact.html" class="zabl-nav-link${isActive('contact.html')}">Contact</a>
        </nav>

        <div class="zabl-header-actions">
          <button type="button" id="zablThemeToggle" class="zabl-theme-btn" aria-label="Toggle theme" title="Switch Dark/Light mode">
            <svg class="i-moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
            <svg class="i-sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
          </button>
          <a href="./profile.html" class="zabl-btn-outline">Profile PDF</a>
          <button type="button" id="zablQuoteTrigger" class="zabl-btn-gold">Request Quote</button>
          <button type="button" id="zablMenuToggle" class="zabl-menu-toggle" aria-label="Open menu" aria-expanded="false">
            <svg class="i-menu" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
            <svg class="i-close" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
      </div>
    </header>

    <div class="zabl-mobile-drawer" id="zablMobileDrawer">
      <a href="./index.html" class="m-link">Home</a>
      <a href="./about.html" class="m-link">About Z. A Business Ltd.</a>
      <a href="./why-zabl.html" class="m-link">Why Z. A Business Ltd.</a>
      <a href="./mission-vision.html" class="m-link">Mission &amp; Vision</a>
      <a href="./managements.html" class="m-link">Management Board</a>
      <a href="./sustainability.html" class="m-link">Sustainability</a>
      <a href="./profile.html" class="m-link">Business Profile PDF</a>
      <a href="./contact.html" class="m-link">Contact Us</a>
      <div style="display:flex;flex-direction:column;gap:12px;margin-top:20px;">
        <a href="https://zablbd.com/ZABusinessLtd-Profile.pdf" target="_blank" rel="noopener noreferrer" class="zabl-btn-outline" style="justify-content:center;">Download Profile PDF</a>
        <button type="button" id="zablDrawerQuoteBtn" class="zabl-btn-gold" style="justify-content:center;">Request Quote</button>
      </div>
    </div>
  `;

  function mountHeader() {
    // Remove old sub-headers / headers / mobile drawers if present
    document.querySelectorAll(".sub-header, .mobile-drawer").forEach((el) => el.remove());
    const existingHeader = document.querySelector("header");
    if (existingHeader) {
      existingHeader.outerHTML = headerHTML;
    } else {
      document.body.insertAdjacentHTML("afterbegin", headerHTML);
    }
    document.body.classList.add("zabl-has-fixed-header");

    // Theme toggle wiring
    const themeBtn = document.getElementById("zablThemeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("za-theme", next); } catch (e) {}
      });
    }

    // Mobile drawer wiring
    const menuToggle = document.getElementById("zablMenuToggle");
    const mobileDrawer = document.getElementById("zablMobileDrawer");
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", () => {
        const open = mobileDrawer.classList.toggle("open");
        menuToggle.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
      });
    }

    // Quote trigger wiring (uses existing modal if available, else navigates to contact.html)
    function triggerQuote() {
      if (typeof window.openQuoteModal === "function") return window.openQuoteModal();
      if (typeof window.openModal === "function") return window.openModal();
      const qm = document.getElementById("quoteModal");
      if (qm) {
        qm.classList.add("open");
        qm.setAttribute("aria-hidden", "false");
        return;
      }
      window.location.href = "./contact.html";
    }
    const qt = document.getElementById("zablQuoteTrigger");
    if (qt) qt.addEventListener("click", triggerQuote);
    const dqt = document.getElementById("zablDrawerQuoteBtn");
    if (dqt) dqt.addEventListener("click", () => {
      if (mobileDrawer) mobileDrawer.classList.remove("open");
      if (menuToggle) menuToggle.classList.remove("open");
      triggerQuote();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountHeader);
  } else {
    mountHeader();
  }
})();
