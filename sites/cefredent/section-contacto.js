/* ============================================================
   CEFREDENT — CONTACTO SECTION
   ============================================================ */

(function () {
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    const mount = document.getElementById('section-contacto');
    if (!mount) return;

    const c = cfg.contact;
    const a = cfg.assets;

    const style = document.createElement('style');
    style.textContent = `
      /* ---------- CONTACTO SECTION ---------- */
      #section-contacto * { box-sizing: border-box; margin: 0; padding: 0; }
      #section-contacto a { text-decoration: none; }

      .cf-contacto {
        width: 100%;
        background-color: #ffffff;
        padding: 80px 0;
      }

      .cf-contacto__inner {
        max-width: 1170px;
        margin: 0 auto;
        padding: 0 20px;
      }

      /* Title row */
      .cf-contacto__title-row {
        padding: 15px 0;
        text-align: center;
      }

      .cf-contacto__title {
        font-family: 'Lato', sans-serif;
        font-size: 32px;
        font-weight: 700;
        color: #003165;
        line-height: 1.3;
        opacity: 0;
        animation: zoomInCont 0.5s ease 0.1s forwards;
      }

      @keyframes zoomInCont {
        from { opacity: 0; transform: scale(0.85); }
        to   { opacity: 1; transform: scale(1); }
      }

      /* Two-column content row */
      .cf-contacto__content-row {
        display: flex;
        align-items: flex-start;
        gap: 40px;
        padding: 15px 0;
        flex-wrap: wrap;
      }

      /* Left: contact info */
      .cf-contacto__info-col {
        flex: 1;
        min-width: 260px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0;
      }

      .cf-contacto__section-label {
        font-family: 'Lato', sans-serif;
        font-size: 22px;
        font-weight: 700;
        color: #000000;
        text-align: center;
        margin-top: 25px;
        display: block;
      }

      .cf-contacto__btn {
        display: inline-block;
        font-family: 'Lato', sans-serif;
        font-size: 18px;
        font-weight: 700;
        color: #003165;
        background-color: transparent;
        border: 3px solid #003165;
        border-radius: 15px;
        padding: 15px 20px;
        text-align: center;
        margin-top: 8px;
        cursor: pointer;
        min-width: 220px;
        transition: background-color 0.2s ease;
        animation: contElevate 1.5s ease-in-out infinite;
      }

      .cf-contacto__btn:hover {
        background-color: rgba(0,49,101,0.05);
      }

      @keyframes contElevate {
        0%, 100% { transform: translateY(0); }
        50%       { transform: translateY(-3px); }
      }

      .cf-contacto__para {
        font-family: 'Open Sans', sans-serif;
        font-size: 18px;
        font-weight: 500;
        color: #003165;
        text-align: center;
        line-height: 1.3;
        margin-top: 8px;
      }

      /* Right: photo + map */
      .cf-contacto__map-col {
        flex: 1;
        min-width: 260px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 16px;
      }

      .cf-contacto__office-img {
        width: 100%;
        height: auto;
        display: block;
        border-radius: 4px;
      }

      /* Map link (static image → opens Google Maps) */
      .cf-contacto__map-link {
        display: block;
        width: 100%;
      }

      .cf-contacto__map-link img {
        width: 100%;
        height: auto;
        display: block;
        border-radius: 4px;
        border: 2px solid #003165;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-contacto {
          padding: 40px 0;
        }

        .cf-contacto__content-row {
          flex-direction: column;
          gap: 24px;
        }

        .cf-contacto__title {
          font-size: 30px;
        }

        .cf-contacto__btn {
          font-size: 16px;
          padding: 12px 16px;
        }

        .cf-contacto__section-label {
          font-size: 20px;
        }
      }
    `;
    document.head.appendChild(style);

    mount.innerHTML = `
      <section class="cf-contacto" id="section-contacto" aria-label="Contacto">
        <div class="cf-contacto__inner">

          <!-- Title -->
          <div class="cf-contacto__title-row">
            <h1 class="cf-contacto__title">CONTÁCTANOS</h1>
          </div>

          <!-- Two columns -->
          <div class="cf-contacto__content-row">

            <!-- Left: contact info -->
            <div class="cf-contacto__info-col">

              <!-- Phone -->
              <span class="cf-contacto__section-label"><strong>Teléfono</strong></span>
              <a class="cf-contacto__btn" href="tel:${c.phone1}">${c.phone1Label}</a>
              <a class="cf-contacto__btn" href="tel:${c.phone2}">${c.phone2Label}</a>

              <!-- Email -->
              <span class="cf-contacto__section-label"><strong>Correo Electrónico</strong></span>
              <a class="cf-contacto__btn" href="mailto:${c.email}">${c.email}</a>

              <!-- Location -->
              <span class="cf-contacto__section-label"><strong>Ubicación</strong></span>
              <p class="cf-contacto__para"><strong>${c.address}</strong></p>

              <!-- Hours -->
              <span class="cf-contacto__section-label"><strong>Horario de Atención</strong></span>
              <p class="cf-contacto__para"><strong>${c.hoursWeekday}</strong></p>
              <p class="cf-contacto__para"><strong>${c.hoursWeekend}</strong></p>

            </div>

            <!-- Right: photo + map -->
            <div class="cf-contacto__map-col">

              <img
                class="cf-contacto__office-img"
                src="${a.officePhoto}"
                alt="Oficina Cefredent"
                loading="lazy"
              />

              <!-- Map: static thumbnail linked to Google Maps (no API key needed) -->
              <a class="cf-contacto__map-link"
                 href="${c.mapUrl}"
                 target="_blank"
                 rel="noreferrer noopener"
                 aria-label="Ver ubicación en Google Maps">
                <img
                  src="https://maps.googleapis.com/maps/api/staticmap?center=${encodeURIComponent(c.address)}&zoom=16&size=600x300&markers=color:blue%7C${encodeURIComponent(c.address)}&key="
                  onerror="this.style.display='none'; this.parentElement.innerHTML += '<div style=\'background:#e8f0fe;padding:30px;text-align:center;border-radius:4px;border:2px solid #003165;\'><p style=\'font-family:Open Sans,sans-serif;color:#003165;font-weight:700;\'>📍 Ver en Google Maps</p><p style=\'font-family:Open Sans,sans-serif;color:#003165;font-size:14px;margin-top:6px;\'>${c.address}</p></div>'"
                  alt="Mapa de ubicación de Cefredent - ${c.address}"
                  loading="lazy"
                  style="width:100%;height:auto;display:block;border-radius:4px;"
                />
              </a>

            </div>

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
