/* ============================================================
   CEFREDENT — NOSOTROS SECTION
   ============================================================ */

(function () {
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    const mount = document.getElementById('section-nosotros');
    if (!mount) return;

    const a = cfg.assets;
    const c = cfg.contact;

    const style = document.createElement('style');
    style.textContent = `
      /* ---------- NOSOTROS SECTION ---------- */
      #section-nosotros * { box-sizing: border-box; margin: 0; padding: 0; }
      #section-nosotros a { text-decoration: none; }

      .cf-nosotros {
        width: 100%;
        background-color: #003165;
        padding: 80px 0;
      }

      .cf-nosotros__inner {
        max-width: 1170px;
        margin: 0 auto;
        padding: 0 20px;
      }

      /* Heading row */
      .cf-nosotros__heading-row {
        padding: 15px 20px;
      }

      .cf-nosotros__title {
        font-family: 'Open Sans', sans-serif;
        font-size: 32px;
        font-weight: 700;
        color: #ffffff;
        text-align: center;
        line-height: 1.3;
        opacity: 0;
        animation: zoomInNos 0.5s ease 0.1s forwards;
      }

      @keyframes zoomInNos {
        from { opacity: 0; transform: scale(0.85); }
        to   { opacity: 1; transform: scale(1); }
      }

      /* Two-column layout: text left, video right */
      .cf-nosotros__content-row {
        display: flex;
        align-items: flex-start;
        gap: 40px;
        padding: 15px 20px;
        flex-wrap: wrap;
      }

      .cf-nosotros__text-col {
        flex: 1;
        min-width: 280px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0;
      }

      .cf-nosotros__badge {
        margin-top: 20px;
        text-align: center;
      }

      .cf-nosotros__badge img {
        height: 100px;
        width: auto;
      }

      .cf-nosotros__para {
        font-family: 'Open Sans', sans-serif;
        font-size: 25px;
        font-weight: 500;
        color: #ffffff;
        text-align: center;
        line-height: 1.3;
        margin-top: 20px;
      }

      .cf-nosotros__para em {
        color: #72C5DD;
        font-style: normal;
      }

      .cf-nosotros__cta-wrap {
        margin-top: 40px;
        text-align: center;
      }

      .cf-nosotros__cta {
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
        animation: nosPulse 1.8s ease-in-out infinite;
      }

      .cf-nosotros__cta:hover {
        background-color: rgba(114, 197, 221, 0.1);
      }

      @keyframes nosPulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(114, 197, 221, 0.4); }
        50%       { box-shadow: 0 0 0 10px rgba(114, 197, 221, 0); }
      }

      /* Video column */
      .cf-nosotros__video-col {
        flex: 1;
        min-width: 280px;
      }

      .cf-nosotros__video {
        width: 100%;
        height: auto;
        display: block;
        border-radius: 4px;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-nosotros {
          padding: 40px 0;
        }

        .cf-nosotros__content-row {
          flex-direction: column;
          padding: 15px 0;
          gap: 24px;
        }

        .cf-nosotros__title {
          font-size: 30px;
        }

        .cf-nosotros__para {
          font-size: 20px;
        }

        .cf-nosotros__badge img {
          height: 80px;
        }

        .cf-nosotros__cta {
          font-size: 23px;
          padding: 15px 20px;
        }

        /* On mobile: video comes first (above text) */
        .cf-nosotros__content-row {
          flex-direction: column-reverse;
        }
      }
    `;
    document.head.appendChild(style);

    mount.innerHTML = `
      <section class="cf-nosotros" id="section-nosotros" aria-label="Sobre nosotros">
        <div class="cf-nosotros__inner">

          <!-- Section title row -->
          <div class="cf-nosotros__heading-row">
            <h1 class="cf-nosotros__title">SOBRE NOSOTROS</h1>
          </div>

          <!-- Content: text + video -->
          <div class="cf-nosotros__content-row">

            <!-- Text column -->
            <div class="cf-nosotros__text-col">

              <div class="cf-nosotros__badge">
                <img src="${a.nosotrosBadge}" alt="Certificado INVIMA" loading="lazy" />
              </div>

              <p class="cf-nosotros__para">
                Somos un grupo de profesionales con más de
                <em>20 años</em> en el sector técnico dental con un
                <em>Know How</em> en <em>prótesis fija</em> de alta estética.
              </p>

              <p class="cf-nosotros__para">
                Contamos con tecnología de punta para brindar un servicio
                <em>100% digital</em>, más rápido, preciso y con
                <em>altos estándares de calidad</em>.
              </p>

              <p class="cf-nosotros__para">
                Da el primer paso y déjanos acompañarte en tu camino hacia la
                <em>odontología digital</em>.
              </p>

              <div class="cf-nosotros__cta-wrap">
                <a class="cf-nosotros__cta"
                   href="${c.whatsappUrl}"
                   target="_blank"
                   rel="noreferrer noopener"
                   aria-label="Escríbenos por WhatsApp">
                  ESCRÍBENOS!
                </a>
              </div>

            </div>

            <!-- Video column -->
            <div class="cf-nosotros__video-col">
              <video
                class="cf-nosotros__video"
                src="${a.nosotrosVideo}"
                controls
                preload="none"
                poster=""
                aria-label="Video sobre Cefredent">
              </video>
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
