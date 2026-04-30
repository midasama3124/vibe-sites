/* ============================================================
   SHARED NAV COMPONENT
   Reads from window.SITE_CONFIG (aliased per site).
   For Cefredent: window.SITE_CONFIG = window.CEFREDENT_CONFIG
   ============================================================ */

(function () {
  /* Wait for DOM + config */
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) {
      console.warn('[nav] window.SITE_CONFIG not found. Did you load config.js first?');
      return;
    }

    const mount = document.getElementById('site-nav');
    if (!mount) return;

    /* ---- Inject nav styles ---- */
    const style = document.createElement('style');
    style.textContent = `
      /* ---------- NAV RESET ---------- */
      #site-nav * { box-sizing: border-box; margin: 0; padding: 0; }
      #site-nav a  { text-decoration: none; color: inherit; }
      #site-nav ul { list-style: none; }

      /* ---------- NAV WRAPPER ---------- */
      .cf-nav {
        width: 100%;
        background-color: #000000;
        position: sticky;
        top: 0;
        z-index: 1000;
      }

      .cf-nav__inner {
        max-width: 1170px;
        margin: 0 auto;
        padding: 10px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }

      /* ---------- LOGO ---------- */
      .cf-nav__logo img {
        height: 50px;
        width: auto;
        display: block;
        cursor: pointer;
      }

      /* ---------- DESKTOP MENU ---------- */
      .cf-nav__links {
        display: flex;
        align-items: center;
        gap: 0;
      }

      .cf-nav__links li a {
        font-family: 'Lato', sans-serif;
        font-size: 16px;
        font-weight: 400;
        color: #ffffff;
        padding: 8px 16px;
        display: block;
        transition: color 0.25s ease;
        white-space: nowrap;
      }

      .cf-nav__links li a:hover {
        color: #72C5DD;
      }

      /* ---------- HAMBURGER (mobile) ---------- */
      .cf-nav__hamburger {
        display: none;
        flex-direction: column;
        justify-content: center;
        gap: 5px;
        cursor: pointer;
        padding: 6px;
        background: none;
        border: none;
        z-index: 1010;
      }

      .cf-nav__hamburger span {
        display: block;
        width: 24px;
        height: 2px;
        background-color: #72C5DD;
        transition: all 0.3s ease;
      }

      /* Hamburger → X when open */
      .cf-nav__hamburger.is-open span:nth-child(1) {
        transform: translateY(7px) rotate(45deg);
      }
      .cf-nav__hamburger.is-open span:nth-child(2) {
        opacity: 0;
      }
      .cf-nav__hamburger.is-open span:nth-child(3) {
        transform: translateY(-7px) rotate(-45deg);
      }

      /* ---------- MOBILE DRAWER ---------- */
      .cf-nav__drawer {
        display: none;
        position: fixed;
        top: 0; left: 0;
        width: 100%; height: 100vh;
        background-color: #003165;
        z-index: 999;
        padding: 80px 30px 40px;
        overflow-y: auto;
        flex-direction: column;
        gap: 0;
      }

      .cf-nav__drawer.is-open {
        display: flex;
      }

      .cf-nav__drawer li {
        border-bottom: 1px solid rgba(255,255,255,0.1);
      }

      .cf-nav__drawer li a {
        font-family: 'Lato', sans-serif;
        font-size: 22px;
        font-weight: 600;
        color: #ffffff;
        padding: 18px 0;
        display: block;
        transition: color 0.2s ease;
      }

      .cf-nav__drawer li a:hover {
        color: #72C5DD;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-nav__links    { display: none; }
        .cf-nav__hamburger { display: flex; }
      }
    `;
    document.head.appendChild(style);

    /* ---- Build nav HTML ---- */
    const logoHref = cfg.logoHref || '/';
    const links    = cfg.navLinks || [];
    const logoSrc  = cfg.assets.logoNav;

    const navLinks = links.map(l =>
      `<li><a href="${l.href}">${l.label}</a></li>`
    ).join('');

    mount.innerHTML = `
      <nav class="cf-nav" role="navigation" aria-label="Main navigation">
        <div class="cf-nav__inner">
          <a class="cf-nav__logo" href="${logoHref}" aria-label="Ir al inicio">
            <img src="${logoSrc}" alt="${cfg.brand.name} logo" loading="eager" />
          </a>

          <!-- Desktop links -->
          <ul class="cf-nav__links">
            ${navLinks}
          </ul>

          <!-- Mobile hamburger -->
          <button class="cf-nav__hamburger" aria-label="Abrir menú" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>

        <!-- Mobile drawer -->
        <ul class="cf-nav__drawer" aria-hidden="true">
          ${navLinks}
        </ul>
      </nav>
    `;

    /* ---- Mobile menu toggle ---- */
    const hamburger = mount.querySelector('.cf-nav__hamburger');
    const drawer    = mount.querySelector('.cf-nav__drawer');

    hamburger.addEventListener('click', function () {
      const isOpen = drawer.classList.toggle('is-open');
      hamburger.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      drawer.setAttribute('aria-hidden', !isOpen);
      /* Prevent body scroll when drawer open */
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close drawer when a link is clicked */
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
