/* ============================================================
   CEFREDENT — HERO SECTION
   GHL custom code block: paste the HTML block at bottom into GHL.
   This script is self-contained (no shared dependencies beyond config).
   ============================================================ */

(function () {
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    const mount = document.getElementById('section-hero');
    if (!mount) return;

    const a = cfg.assets;
    const c = cfg.contact;

    const style = document.createElement('style');
    style.textContent = `
      /* ---------- HERO SECTION ---------- */
      #section-hero * { box-sizing: border-box; margin: 0; padding: 0; }
      #section-hero a  { text-decoration: none; }

      .cf-hero {
        position: relative;
        width: 100%;
        padding: 100px 0 220px;
        background-image: url('${a.heroBg}');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
      }

      .cf-hero__inner {
        max-width: 1170px;
        margin: 0 auto;
        padding: 15px 20px 0;
      }

      .cf-hero__col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0;
      }

      /* Badge desktop (INVIMA cert / tagline image) */
      .cf-hero__badge {
        margin-top: 20px;
        text-align: center;
      }

      .cf-hero__badge img {
        height: 100px;
        width: auto;
      }

      .cf-hero__badge--desktop { display: block; }
      .cf-hero__badge--mobile  { display: none; }

      /* Headline text */
      .cf-hero__headline {
        font-family: 'Open Sans', sans-serif;
        font-size: 30px;
        font-weight: 400;
        color: #ffffff;
        text-align: center;
        line-height: 1.3;
        margin-top: 20px;
      }

      .cf-hero__headline em {
        color: #72C5DD;
        font-style: normal;
      }

      /* CTA button */
      .cf-hero__cta-wrap {
        margin-top: 40px;
        text-align: center;
      }

      .cf-hero__cta {
        display: inline-block;
        font-family: 'Lato', sans-serif;
        font-size: 25px;
        font-weight: 800;
        color: #72C5DD;
        background-color: #003165;
        border: 3px solid #72C5DD;
        border-radius: 20px;
        padding: 20px 30px;
        line-height: 1.2;
        cursor: pointer;
        animation: heroRocking 1.2s ease-in-out infinite;
      }

      .cf-hero__cta:hover {
        background-color: #004080;
      }

      @keyframes heroRocking {
        0%, 100% { transform: rotate(0deg); }
        20%       { transform: rotate(-2deg); }
        40%       { transform: rotate(2deg); }
        60%       { transform: rotate(-1.5deg); }
        80%       { transform: rotate(1.5deg); }
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-hero {
          padding: 60px 20px 100px;
          background-image: url('${a.heroBg}');
          background-position: center top;
        }

        .cf-hero__badge img {
          height: 80px;
        }

        .cf-hero__badge--desktop { display: none; }
        .cf-hero__badge--mobile  { display: block; }

        .cf-hero__headline {
          font-size: 20px;
        }

        .cf-hero__cta {
          font-size: 23px;
          padding: 15px 20px;
        }

        .cf-hero__cta-wrap {
          margin-top: 20px;
        }
      }
    `;
    document.head.appendChild(style);

    mount.innerHTML = `
      <section class="cf-hero" id="hero" aria-label="Hero">
        <div class="cf-hero__inner">
          <div class="cf-hero__col">

            <!-- Badge: desktop shows full tagline image, mobile shows alternate -->
            <div class="cf-hero__badge cf-hero__badge--desktop">
              <img src="${a.heroBadgeDesktop}" alt="20 años de experiencia - Certificado INVIMA" loading="eager" />
            </div>
            <div class="cf-hero__badge cf-hero__badge--mobile">
              <img src="${a.heroBadgeMobile}" alt="20 años de experiencia - Certificado INVIMA" loading="eager" />
            </div>

            <!-- Headline -->
            <p class="cf-hero__headline">
              <strong>20 Años de Experiencia en Prótesis Fija</strong><br>
              <strong>Orgullosamente <em>certificados</em> por el <em>INVIMA</em></strong>
            </p>

            <!-- CTA -->
            <div class="cf-hero__cta-wrap">
              <a class="cf-hero__cta" href="${c.whatsappUrl}" target="_blank" rel="noreferrer noopener" aria-label="Escríbenos por WhatsApp">
                ESCRÍBENOS!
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
