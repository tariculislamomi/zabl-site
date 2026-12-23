(function () {
  // Inject shared footer styles once
  if (!document.getElementById("zabl-shared-footer-style")) {
    const style = document.createElement("style");
    style.id = "zabl-shared-footer-style";
    style.textContent = `
      .zabl-footer {
        position: relative;
        z-index: 10;
        background: var(--bg-obsidian, #0B0C0E);
        border-top: 1px solid var(--border, rgba(201, 168, 106, 0.22));
        padding: 64px 28px 26px;
        color: var(--text-muted, #9FA3AD);
        font-family: var(--sans, 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif);
        font-size: 0.88rem;
        line-height: 1.65;
      }
      html[data-theme="light"] .zabl-footer {
        background: var(--bg-obsidian, #F7F5F0);
        border-top-color: var(--border, rgba(138, 106, 46, 0.28));
        color: var(--text-muted, #5A5F6B);
      }
      .zabl-footer * {
        box-sizing: border-box;
      }
      .zabl-footer-grid {
        max-width: 1320px;
        margin: 0 auto 44px;
        display: grid;
        grid-template-columns: 1.35fr 1.15fr 1.15fr 0.85fr;
        gap: 36px;
        text-align: left;
      }
      .zabl-footer-col h4 {
        font-family: var(--serif, 'Cormorant Garamond', Georgia, serif);
        font-size: 1.35rem;
        font-weight: 600;
        color: var(--gold-light, #E2C992);
        margin: 0 0 16px;
        letter-spacing: 0.02em;
      }
      html[data-theme="light"] .zabl-footer-col h4 {
        color: var(--gold-light, #7A5C25);
      }
      .zabl-footer-col p {
        color: var(--text-muted, #9FA3AD);
        line-height: 1.7;
        margin: 0 0 12px;
        font-size: 0.86rem;
      }
      .zabl-footer-contact-line {
        display: flex;
        align-items: flex-start;
        gap: 9px;
        margin-bottom: 10px;
        font-size: 0.86rem;
        color: var(--text-muted, #9FA3AD);
      }
      .zabl-footer-contact-line svg {
        width: 15px;
        height: 15px;
        color: var(--gold, #C9A86A);
        flex-shrink: 0;
        margin-top: 4px;
      }
      .zabl-footer-contact-line a {
        color: var(--text-main, #F5F2EB);
        text-decoration: none;
        transition: color 0.2s ease;
        word-break: break-word;
      }
      html[data-theme="light"] .zabl-footer-contact-line a {
        color: var(--text-main, #16181D);
      }
      .zabl-footer-contact-line a:hover {
        color: var(--gold-light, #E2C992);
      }
      .zabl-footer-links {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .zabl-footer-links a {
        color: var(--text-muted, #9FA3AD);
        text-decoration: none;
        font-size: 0.86rem;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        transition: color 0.2s ease, transform 0.2s ease;
      }
      .zabl-footer-links a::before {
        content: "›";
        color: var(--gold, #C9A86A);
        font-weight: 700;
      }
      .zabl-footer-links a:hover {
        color: var(--gold-light, #E2C992);
        transform: translateX(4px);
      }
      .zabl-footer-bottom {
        max-width: 1320px;
        margin: 0 auto;
        padding-top: 22px;
        border-top: 1px solid var(--border, rgba(201, 168, 106, 0.22));
        text-align: center;
        font-size: 0.82rem;
        color: var(--text-muted, #9FA3AD);
        display: flex;
        flex-direction: column;
        gap: 6px;
        align-items: center;
      }
      .zabl-footer-bottom p {
        margin: 0;
        line-height: 1.6;
      }
      .zabl-footer-credit a {
        color: var(--gold-light, #E2C992);
        text-decoration: none;
        font-weight: 600;
        letter-spacing: 0.03em;
        transition: color 0.2s ease, opacity 0.2s ease;
      }
      html[data-theme="light"] .zabl-footer-credit a {
        color: var(--gold, #8A6A2E);
      }
      .zabl-footer-credit a:hover {
        text-decoration: underline;
        opacity: 0.9;
      }

      /* Tablet & Mobile Friendly */
      @media (max-width: 960px) {
        .zabl-footer {
          padding: 52px 20px 24px;
        }
        .zabl-footer-grid {
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 34px;
        }
      }
      @media (max-width: 580px) {
        .zabl-footer {
          padding: 44px 18px 22px;
        }
        .zabl-footer-grid {
          grid-template-columns: 1fr;
          gap: 26px;
          margin-bottom: 28px;
        }
        .zabl-footer-col h4 {
          font-size: 1.25rem;
          margin-bottom: 12px;
        }
        .zabl-footer-bottom {
          font-size: 0.78rem;
          padding-top: 18px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const footerHTML = `
    <footer class="zabl-footer" aria-label="Site Footer">
      <div class="zabl-footer-grid">
        <!-- Column 1: About -->
        <div class="zabl-footer-col">
          <h4>About Z. A. Business Ltd.</h4>
          <p>Z.A Business Ltd is a garments accessories manufacturer, We are generally supply belts, twill tape, drawstring , draw cord, Elastic. Leather badge , Tassel, bow all kind of woven label &amp; paper item</p>
        </div>

        <!-- Column 2: Corporate Location -->
        <div class="zabl-footer-col">
          <h4>Corporate Location</h4>
          <div class="zabl-footer-contact-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <a href="https://maps.google.com/?q=House+%23+69+(3rd+Floor),+Road+%23+08,+Block+%23+D,+Niketon,+Gulshan-1,+Dhaka-1212,+Bangladesh" target="_blank" rel="noopener noreferrer">
              House # 69 (3rd Floor),<br/>
              Road # 08, Block # D, Niketon,<br/>
              Gulshan-1, Dhaka-1212, Bangladesh.
            </a>
          </div>
          <div class="zabl-footer-contact-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
            <a href="mailto:info@zablbd.com">info@zablbd.com</a>
          </div>
          <div class="zabl-footer-contact-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <a href="tel:+8801717920828">+880 1717 920 828</a>
          </div>
          <div class="zabl-footer-contact-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <a href="tel:+88028834695">+88 02 8834695</a>
          </div>
        </div>

        <!-- Column 3: Factory Locations -->
        <div class="zabl-footer-col">
          <h4>Factory Location One</h4>
          <div class="zabl-footer-contact-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span>
              Plot-270, Sector-07,<br/>
              Tushardhara, Vuigar, Kutubpur,<br/>
              Fatullah, PS: Narayanganj-1421,<br/>
              Bangladesh
            </span>
          </div>

          <h4 style="margin-top: 22px;">Factory Location Two</h4>
          <div class="zabl-footer-contact-line">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span>
              6/1, Trimohoni Matbor Bari More,<br/>
              Khilgaon, Dhaka-1219,<br/>
              Bangladesh
            </span>
          </div>
        </div>

        <!-- Column 4: Useful Links -->
        <div class="zabl-footer-col">
          <h4>Useful Links</h4>
          <ul class="zabl-footer-links">
            <li><a href="./about.html">About Company</a></li>
            <li><a href="./why-zabl.html">Why We Are</a></li>
            <li><a href="./mission-vision.html">Mission &amp; Vision</a></li>
            <li><a href="./managements.html">The Team</a></li>
            <li><a href="./sustainability.html">Sustainability</a></li>
            <li><a href="./profile.html">Business Profile</a></li>
            <li><a href="./contact.html">Contact Us</a></li>
          </ul>
        </div>
      </div>

      <div class="zabl-footer-bottom">
        <p>&copy; 2026 Z. A. Business Limited. All Rights Reserved. | Premier Garments Accessories &amp; Trims Manufacturer in Bangladesh.</p>
        <p class="zabl-footer-credit">Developed by <a href="https://dezitexit.com" target="_blank" rel="noopener noreferrer">DEZITEX IT LTD</a></p>
      </div>
    </footer>
  `;

  function mountFooter() {
    let target = document.getElementById("site-footer");
    if (target) {
      target.innerHTML = footerHTML;
      return;
    }
    const existingFooter = document.querySelector("footer");
    if (existingFooter) {
      existingFooter.outerHTML = footerHTML;
    } else {
      document.body.insertAdjacentHTML("beforeend", footerHTML);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountFooter);
  } else {
    mountFooter();
  }
})();
