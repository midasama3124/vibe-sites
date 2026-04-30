/* ============================================================
   CEFREDENT — SERVICIOS SECTION
   ============================================================ */

(function () {
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    const mount = document.getElementById('section-servicios');
    if (!mount) return;

    const c = cfg.contact;
    const servicios = cfg.servicios || [];

    const style = document.createElement('style');
    style.textContent = `
      /* ---------- SERVICIOS SECTION ---------- */
      #section-servicios * { box-sizing: border-box; margin: 0; padding: 0; }
      #section-servicios a { text-decoration: none; }

      .cf-servicios {
        width: 100%;
        background-color: #ffffff;
        padding: 80px 0;
      }

      .cf-servicios__inner {
        max-width: 100%;
        margin: 0 auto;
      }

      /* Heading row */
      .cf-servicios__heading-row {
        max-width: 1170px;
        margin: 0 auto;
        padding: 15px 20px;
        text-align: center;
      }

      .cf-servicios__title {
        font-family: 'Lato', sans-serif;
        font-size: 32px;
        font-weight: 700;
        color: #003165;
        text-align: center;
        line-height: 1.3;
        opacity: 0;
        animation: zoomInServ 0.5s ease 0.1s forwards;
      }

      @keyframes zoomInServ {
        from { opacity: 0; transform: scale(0.85); }
        to   { opacity: 1; transform: scale(1); }
      }

      .cf-servicios__cta-wrap {
        margin-top: 30px;
        text-align: center;
      }

      .cf-servicios__cta {
        display: inline-block;
        font-family: 'Lato', sans-serif;
        font-size: 25px;
        font-weight: 800;
        color: #003165;
        background-color: transparent;
        border: 3px solid #003165;
        border-radius: 20px;
        padding: 20px 30px;
        line-height: 1.2;
        cursor: pointer;
        animation: servRocking 1.2s ease-in-out infinite;
      }

      .cf-servicios__cta:hover {
        background-color: rgba(0, 49, 101, 0.05);
      }

      @keyframes servRocking {
        0%, 100% { transform: rotate(0deg); }
        20%       { transform: rotate(-2deg); }
        40%       { transform: rotate(2deg); }
        60%       { transform: rotate(-1.5deg); }
        80%       { transform: rotate(1.5deg); }
      }

      /* Cards grid */
      .cf-servicios__grid-row {
        max-width: 1170px;
        margin: 0 auto;
        padding: 20px 60px;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 20px;
      }

      .cf-servicio-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 0 0 calc(33.333% - 14px);
        min-width: 200px;
        max-width: 280px;
        padding: 10px 5px;
      }

      .cf-servicio-card__img {
        width: auto;
        height: auto;
        max-height: 120px;
        object-fit: contain;
        display: block;
        margin: 0 auto;
        padding: 10px;
      }

      .cf-servicio-card__btn {
        display: block;
        font-family: 'Lato', sans-serif;
        font-size: 20px;
        font-weight: 700;
        color: #003165;
        background-color: transparent;
        border: 3px solid #003165;
        border-radius: 15px;
        padding: 15px 20px;
        text-align: center;
        margin-top: 10px;
        cursor: pointer;
        width: 100%;
        transition: background-color 0.2s ease, color 0.2s ease;
      }

      .cf-servicio-card__btn:hover {
        background-color: #003165;
        color: #ffffff;
      }

      .cf-servicio-card__desc {
        font-family: 'Open Sans', sans-serif;
        font-size: 20px;
        font-weight: 500;
        color: #000000;
        text-align: center;
        line-height: 1.3;
        margin-top: 10px;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-servicios {
          padding: 40px 0;
        }

        .cf-servicios__grid-row {
          padding: 10px 20px 20px;
          gap: 24px;
        }

        .cf-servicio-card {
          flex: 0 0 100%;
          max-width: 100%;
        }

        .cf-servicios__cta {
          font-size: 23px;
          padding: 15px 20px;
        }

        .cf-servicios__title {
          font-size: 30px;
        }

        .cf-servicio-card__desc {
          font-size: 18px;
        }
      }
    `;
    document.head.appendChild(style);

    const cards = servicios.map(s => `
      <div class="cf-servicio-card">
        <img class="cf-servicio-card__img" src="${s.image}" alt="${s.label}" loading="lazy" />
        <a class="cf-servicio-card__btn" href="${s.href}">${s.label}</a>
        <p class="cf-servicio-card__desc">${s.desc}</p>
      </div>
    `).join('');

    mount.innerHTML = `
      <section class="cf-servicios" id="section-servicios" aria-label="Servicios">
        <div class="cf-servicios__inner">

          <!-- Heading + main CTA -->
          <div class="cf-servicios__heading-row">
            <h1 class="cf-servicios__title">SERVICIOS</h1>
            <div class="cf-servicios__cta-wrap">
              <a class="cf-servicios__cta"
                 href="${c.whatsappUrl}"
                 target="_blank"
                 rel="noreferrer noopener"
                 aria-label="Escríbenos por WhatsApp">
                ESCRÍBENOS!
              </a>
            </div>
          </div>

          <!-- Service cards grid -->
          <div class="cf-servicios__grid-row">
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
