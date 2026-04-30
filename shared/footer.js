/* ============================================================
   SHARED FOOTER COMPONENT
   Reads from window.SITE_CONFIG
   ============================================================ */

(function () {
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) {
      console.warn('[footer] window.SITE_CONFIG not found.');
      return;
    }

    const mount = document.getElementById('site-footer');
    if (!mount) return;

    const style = document.createElement('style');
    style.textContent = `
      /* ---------- FOOTER RESET ---------- */
      #site-footer * { box-sizing: border-box; margin: 0; padding: 0; }
      #site-footer a  { text-decoration: none; color: inherit; }
      #site-footer ul { list-style: none; }

      /* ---------- FOOTER WRAPPER ---------- */
      .cf-footer {
        width: 100%;
        background-color: #000000;
        padding: 20px 0;
      }

      .cf-footer__inner {
        max-width: 1170px;
        margin: 0 auto;
        padding: 0 20px;
      }

      /* ---------- LOGO ROW ---------- */
      .cf-footer__logo-row {
        display: flex;
        justify-content: center;
        padding: 15px 0;
      }

      .cf-footer__logo img {
        height: 100px;
        width: auto;
        display: block;
        cursor: pointer;
      }

      /* ---------- NAV COLUMNS ROW ---------- */
      .cf-footer__nav-row {
        display: flex;
        justify-content: space-between;
        gap: 40px;
        padding: 15px 0;
      }

      .cf-footer__nav-col h3 {
        font-family: 'Lato', sans-serif;
        font-size: 20px;
        font-weight: 700;
        color: #72C5DD;
        margin-bottom: 12px;
      }

      .cf-footer__nav-col ul li {
        margin-bottom: 4px;
      }

      .cf-footer__nav-col ul li a {
        font-family: 'Open Sans', sans-serif;
        font-size: 18px;
        font-weight: 500;
        color: #ffffff;
        transition: color 0.2s ease;
        display: block;
        padding: 4px 0;
      }

      .cf-footer__nav-col ul li a:hover {
        color: #72C5DD;
      }

      /* ---------- COPYRIGHT ROW ---------- */
      .cf-footer__bottom {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        padding: 15px 0 5px;
        text-align: center;
      }

      .cf-footer__copyright,
      .cf-footer__dev {
        font-family: 'Open Sans', sans-serif;
        font-size: 18px;
        font-weight: 500;
        color: #ffffff;
      }

      .cf-footer__dev a {
        color: #72C5DD;
        transition: color 0.2s ease;
      }

      .cf-footer__dev a:hover {
        text-decoration: underline;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-footer__logo img {
          height: 80px;
        }

        .cf-footer__nav-row {
          flex-direction: column;
          gap: 24px;
        }

        .cf-footer__copyright,
        .cf-footer__dev {
          font-size: 16px;
        }
      }
    `;
    document.head.appendChild(style);

    /* ---- Build footer columns ---- */
    const fnav    = cfg.footerNav || {};
    const logoSrc = cfg.assets.logoFooter;
    const logoHref = cfg.logoHref || '/';

    function buildCol(title, links) {
      const items = (links || []).map(l =>
        `<li><a href="${l.href}">${l.label}</a></li>`
      ).join('');
      return `
        <div class="cf-footer__nav-col">
          <h3>${title}</h3>
          <ul>${items}</ul>
        </div>
      `;
    }

    const dev = cfg.developer || {};

    mount.innerHTML = `
      <footer class="cf-footer">
        <div class="cf-footer__inner">

          <!-- Logo -->
          <div class="cf-footer__logo-row">
            <a class="cf-footer__logo" href="${logoHref}" aria-label="Ir al inicio">
              <img src="${logoSrc}" alt="${cfg.brand.name} logo" loading="lazy" />
            </a>
          </div>

          <!-- Nav columns -->
          <div class="cf-footer__nav-row">
            ${buildCol('Servicios', fnav.servicios)}
            ${buildCol('Productos', fnav.productos)}
          </div>

          <!-- Copyright -->
          <div class="cf-footer__bottom">
            <p class="cf-footer__copyright">${cfg.copyright}</p>
            <p class="cf-footer__dev">
              Desarrollado por <a href="${dev.href}" target="_blank" rel="noopener noreferrer">${dev.label}</a>
            </p>
          </div>

        </div>
      </footer>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
