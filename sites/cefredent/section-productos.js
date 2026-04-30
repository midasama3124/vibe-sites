/* ============================================================
   CEFREDENT — PRODUCTOS SECTION
   ============================================================ */

(function () {
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    const mount = document.getElementById('section-productos');
    if (!mount) return;

    const c = cfg.contact;
    const productos = cfg.productos || [];

    const style = document.createElement('style');
    style.textContent = `
      /* ---------- PRODUCTOS SECTION ---------- */
      #section-productos * { box-sizing: border-box; margin: 0; padding: 0; }
      #section-productos a { text-decoration: none; }

      .cf-productos {
        width: 100%;
        background-color: #003165;
        padding: 80px 0;
      }

      .cf-productos__inner {
        max-width: 100%;
        margin: 0 auto;
      }

      /* Heading row */
      .cf-productos__heading-row {
        max-width: 1170px;
        margin: 0 auto;
        padding: 15px 20px;
        text-align: center;
      }

      .cf-productos__title {
        font-family: 'Lato', sans-serif;
        font-size: 32px;
        font-weight: 700;
        color: #ffffff;
        text-align: center;
        line-height: 1.3;
        opacity: 0;
        animation: zoomInProd 0.5s ease 0.1s forwards;
      }

      @keyframes zoomInProd {
        from { opacity: 0; transform: scale(0.85); }
        to   { opacity: 1; transform: scale(1); }
      }

      .cf-productos__cta-wrap {
        margin-top: 30px;
        text-align: center;
      }

      .cf-productos__cta {
        display: inline-block;
        font-family: 'Lato', sans-serif;
        font-size: 25px;
        font-weight: 800;
        color: #72C5DD;
        background-color: transparent;
        border: 3px solid #72C5DD;
        border-radius: 20px;
        padding: 20px 30px;
        line-height: 1.2;
        cursor: pointer;
        animation: prodPulse 1.8s ease-in-out infinite;
      }

      .cf-productos__cta:hover {
        background-color: rgba(114, 197, 221, 0.1);
      }

      @keyframes prodPulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(114, 197, 221, 0.4); }
        50%       { box-shadow: 0 0 0 10px rgba(114, 197, 221, 0); }
      }

      /* Cards grid */
      .cf-productos__grid-row {
        max-width: 1170px;
        margin: 0 auto;
        padding: 20px 60px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 20px;
      }

      .cf-producto-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 0 0 calc(33.333% - 14px);
        min-width: 200px;
        max-width: 280px;
        padding: 10px 5px;
      }

      .cf-producto-card__img {
        width: auto;
        height: auto;
        max-height: 120px;
        object-fit: contain;
        display: block;
        margin: 0 auto;
        padding: 10px;
      }

      .cf-producto-card__btn {
        display: block;
        font-family: 'Lato', sans-serif;
        font-size: 20px;
        font-weight: 700;
        color: #ffffff;
        background-color: transparent;
        border: 3px solid #ffffff;
        border-radius: 15px;
        padding: 15px 20px;
        text-align: center;
        margin-top: 10px;
        cursor: pointer;
        width: 100%;
        transition: background-color 0.2s ease;
      }

      .cf-producto-card__btn:hover {
        background-color: rgba(255,255,255,0.1);
      }

      .cf-producto-card__desc {
        font-family: 'Open Sans', sans-serif;
        font-size: 20px;
        font-weight: 500;
        color: #ffffff;
        text-align: center;
        line-height: 1.3;
        margin-top: 10px;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-productos {
          padding: 40px 0;
        }

        .cf-productos__grid-row {
          padding: 10px 20px 20px;
          gap: 24px;
        }

        .cf-producto-card {
          flex: 0 0 100%;
          max-width: 100%;
        }

        .cf-productos__title {
          font-size: 30px;
        }

        .cf-productos__cta {
          font-size: 23px;
          padding: 15px 20px;
        }

        .cf-producto-card__desc {
          font-size: 18px;
        }
      }
    `;
    document.head.appendChild(style);

    const cards = productos.map(p => `
      <div class="cf-producto-card">
        <img class="cf-producto-card__img" src="${p.image}" alt="${p.label}" loading="lazy" />
        <a class="cf-producto-card__btn" href="${p.href}">${p.label}</a>
        <p class="cf-producto-card__desc">${p.desc}</p>
      </div>
    `).join('');

    mount.innerHTML = `
      <section class="cf-productos" id="section-productos" aria-label="Productos">
        <div class="cf-productos__inner">

          <!-- Heading + CTA -->
          <div class="cf-productos__heading-row">
            <h1 class="cf-productos__title">PRODUCTOS</h1>
            <div class="cf-productos__cta-wrap">
              <a class="cf-productos__cta"
                 href="${c.whatsappUrl}"
                 target="_blank"
                 rel="noreferrer noopener"
                 aria-label="Escríbenos por WhatsApp">
                ESCRÍBENOS!
              </a>
            </div>
          </div>

          <!-- Product cards grid -->
          <div class="cf-productos__grid-row">
            ${cards}
          </div>

        </div>
      </section>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
