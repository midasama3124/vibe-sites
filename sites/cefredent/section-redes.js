/* ============================================================
   CEFREDENT — REDES SOCIALES SECTION
   ============================================================ */

(function () {
  function init() {
    const cfg = window.SITE_CONFIG;
    if (!cfg) return;

    const mount = document.getElementById('section-redes');
    if (!mount) return;

    const social = cfg.social || {};
    const posts  = cfg.instagramPosts || [];

    const style = document.createElement('style');
    style.textContent = `
      /* ---------- REDES SOCIALES SECTION ---------- */
      #section-redes * { box-sizing: border-box; margin: 0; padding: 0; }
      #section-redes a { text-decoration: none; }

      .cf-redes {
        width: 100%;
        background-color: #003165;
        padding: 80px 0;
      }

      .cf-redes__inner {
        max-width: 1170px;
        margin: 0 auto;
        padding: 0 20px;
      }

      /* Title row */
      .cf-redes__title-row {
        padding: 15px 0;
        text-align: center;
      }

      .cf-redes__title {
        font-family: 'Lato', sans-serif;
        font-size: 32px;
        font-weight: 700;
        color: #ffffff;
        line-height: 1.3;
        opacity: 0;
        animation: zoomInRed 0.5s ease 0.1s forwards;
      }

      @keyframes zoomInRed {
        from { opacity: 0; transform: scale(0.85); }
        to   { opacity: 1; transform: scale(1); }
      }

      /* Social buttons row */
      .cf-redes__buttons-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0;
        gap: 20px;
        flex-wrap: wrap;
      }

      .cf-redes__social-btn {
        display: inline-block;
        font-family: 'Lato', sans-serif;
        font-size: 18px;
        font-weight: 700;
        color: #ffffff;
        background-color: transparent;
        border: 3px solid #ffffff;
        border-radius: 15px;
        padding: 15px 20px;
        text-align: center;
        cursor: pointer;
        animation: redPulse 1.8s ease-in-out infinite;
        transition: background-color 0.2s ease;
        min-width: 160px;
      }

      .cf-redes__social-btn:hover {
        background-color: rgba(255,255,255,0.1);
      }

      @keyframes redPulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.3); }
        50%       { box-shadow: 0 0 0 10px rgba(255,255,255,0); }
      }

      /* Instagram post grid row */
      .cf-redes__posts-row {
        display: flex;
        gap: 16px;
        padding: 20px 60px 0;
        flex-wrap: wrap;
        justify-content: center;
        margin-top: 20px;
      }

      .cf-redes__post {
        flex: 0 0 calc(33.333% - 11px);
        min-width: 200px;
        max-width: 320px;
        border: 3px solid #72C5DD;
        overflow: hidden;
        cursor: pointer;
        display: block;
        transition: opacity 0.2s ease;
      }

      .cf-redes__post:hover {
        opacity: 0.85;
      }

      .cf-redes__post img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        display: block;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 480px) {
        .cf-redes {
          padding: 40px 0;
        }

        .cf-redes__buttons-row {
          flex-direction: column;
          align-items: center;
        }

        .cf-redes__posts-row {
          padding: 20px 0 0;
          gap: 12px;
        }

        .cf-redes__post {
          flex: 0 0 100%;
          max-width: 100%;
        }

        .cf-redes__post img {
          height: 220px;
        }

        .cf-redes__title {
          font-size: 30px;
        }
      }
    `;
    document.head.appendChild(style);

    const postCards = posts.map(p => `
      <a class="cf-redes__post"
         href="${p.href}"
         target="_blank"
         rel="noreferrer noopener"
         aria-label="Ver publicación en Instagram">
        <img src="${p.image}" alt="Publicación de Instagram de Cefredent" loading="lazy" />
      </a>
    `).join('');

    mount.innerHTML = `
      <section class="cf-redes" id="section-redes" aria-label="Redes sociales">
        <div class="cf-redes__inner">

          <!-- Title -->
          <div class="cf-redes__title-row">
            <h1 class="cf-redes__title">SÍGUENOS</h1>
          </div>

          <!-- Social platform buttons -->
          <div class="cf-redes__buttons-row">
            <a class="cf-redes__social-btn"
               href="${social.instagram}"
               target="_blank"
               rel="noreferrer noopener"
               aria-label="Seguir en Instagram">
              INSTAGRAM
            </a>
            <a class="cf-redes__social-btn"
               href="${social.facebook}"
               target="_blank"
               rel="noreferrer noopener"
               aria-label="Seguir en Facebook">
              FACEBOOK
            </a>
          </div>

          <!-- Instagram post grid -->
          <div class="cf-redes__posts-row">
            ${postCards}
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
