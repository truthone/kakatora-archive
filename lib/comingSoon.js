// Self-contained so the maintenance response never needs the archive's scripts or assets.
export const comingSoonHtml = /* html */ `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#faf9f5">
    <title>배우 이주승 아카이브 2.0 — coming soon</title>
    <link rel="icon" href="data:,">
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: #faf9f5;
        color: #1b2539;
        font-family: system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
      }
      main {
        --inset: clamp(1.25rem, 4vmin, 3rem);
        position: relative;
        display: grid;
        place-items: center;
        min-height: 100vh;
        min-height: 100svh;
        padding: min(5rem, 10svh) 1rem min(6rem, 22svh);
        text-align: center;
      }
      .finder {
        position: absolute;
        inset: var(--inset);
        pointer-events: none;
        --line: linear-gradient(#aeb3ba, #aeb3ba);
        background:
          var(--line) left top, var(--line) right top,
          var(--line) left bottom, var(--line) right bottom,
          var(--line) left top, var(--line) right top,
          var(--line) left bottom, var(--line) right bottom;
        background-size: 21px 1px, 21px 1px, 21px 1px, 21px 1px,
                         1px 21px, 1px 21px, 1px 21px, 1px 21px;
        background-repeat: no-repeat;
      }
      .photos {
        display: block;
        width: min(84vw, 47vh, 27rem);
        height: auto;
        margin: 0 auto clamp(1.7rem, 5vh, 3.5rem);
        overflow: visible;
      }
      h1 {
        margin: 0;
        font-size: clamp(1rem, 2.35vmin, 1.4rem);
        font-weight: 600;
        letter-spacing: -.045em;
        word-spacing: .07em;
        line-height: 1.5;
        word-break: keep-all;
      }
      p {
        margin: .03em 0 0;
        color: #2049bb;
        font: italic clamp(2.8rem, min(16vw, 13vh), 7.5rem)/1.05
          "Times New Roman", "Liberation Serif", "Noto Serif", serif;
        letter-spacing: -.065em;
      }
      button {
        position: absolute;
        bottom: var(--inset);
        display: grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid #cbd0d9;
        color: #34415b;
        background: transparent;
        padding: 0;
        width: 44px;
        height: 44px;
        cursor: pointer;
      }
      button:hover { color: #2049bb; border-color: currentColor; }
      button:focus-visible { outline: 2px solid #2049bb; outline-offset: 4px; }
      @media (max-height: 420px) and (orientation: landscape) {
        main { padding: 2rem 4rem; }
        button { right: calc(var(--inset) + 1rem); bottom: calc(var(--inset) + 1rem); }
      }
      button[hidden], .play, .paused .pause { display: none; }
      .paused .play { display: block; }

      .print {
        transform-origin: 220px 130px;
        filter: drop-shadow(0 2px 3px #3525091c) drop-shadow(0 9px 10px #392a1515);
      }
      .left { --open: translate(-76px, 8px) rotate(-16deg); --closed: rotate(-6deg); }
      .right { --open: translate(76px, 8px) rotate(16deg); --closed: rotate(6deg); }
      .front { --open: translateY(-8px) rotate(-3deg); --closed: translateY(4px); }
      .print { transform: var(--open); }
      .glint { transform-box: fill-box; transform-origin: center; }
      @keyframes fan {
        0%, 24%, 94%, 100% { transform: var(--open); }
        55%, 63% { transform: var(--closed); }
      }
      @keyframes sparkle {
        0%, 20%, 100% { transform: scale(1); }
        42%, 78% { transform: scale(0); }
        92% { transform: scale(1.18); }
      }
      @media (prefers-reduced-motion: no-preference) {
        .moving .print { animation: fan 4s cubic-bezier(.65, 0, .28, 1) infinite; }
        .moving .glint { animation: sparkle 4s ease-in-out infinite; }
        .moving .glint:last-child { animation-delay: .18s; }
        .moving.paused .photos * { animation-play-state: paused; }
      }
    </style>
  </head>
  <body>
    <main>
      <div class="finder" aria-hidden="true"></div>
      <div>
        <svg class="photos" viewBox="0 0 440 268" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <rect id="paper" x="130" y="23" width="180" height="212" rx="4" fill="#fffefa"/>
            <linearGradient id="dusk" x2="0" y2="1">
              <stop stop-color="#f55f33"/>
              <stop offset=".65" stop-color="#ffbb73"/>
              <stop offset="1" stop-color="#fff0b6"/>
            </linearGradient>
            <linearGradient id="night" x2="0" y2="1">
              <stop stop-color="#161968"/>
              <stop offset=".56" stop-color="#5363ca"/>
              <stop offset="1" stop-color="#ffbda4"/>
            </linearGradient>
            <linearGradient id="sky" x2="0" y2="1">
              <stop stop-color="#2456d6"/>
              <stop offset=".5" stop-color="#67acff"/>
              <stop offset="1" stop-color="#ffe8bb"/>
            </linearGradient>
            <path id="star" d="M0 -17Q1 -1 13 0Q1 1 0 17Q-1 1 -13 0Q-1 -1 0 -17"/>
          </defs>
          <g class="print left">
            <use href="#paper"/>
            <path fill="url(#dusk)" d="M141 34h158v158H141z"/>
            <circle cx="171" cy="113" r="17" fill="#fff6cc"/>
            <path fill="#e87547" d="M141 143l34 -6 25 -14 58 9 41 -2v62H141z"/>
            <path fill="#a83c41" d="M141 141q29 1 69 25l89 -7v33H141z"/>
          </g>
          <g class="print right">
            <use href="#paper"/>
            <path fill="url(#night)" d="M141 34h158v158H141z"/>
            <path fill="#fff8de" d="M260 59a12 12 0 1 0 14 15q-15 3 -14 -15"/>
            <path fill="#20256a" d="M141 156l80 -35 21 24 35 -18 22 11v54H141z"/>
            <path fill="#181948" d="M141 165l44 -14 46 26 68 -26v41H141z"/>
            <g fill="#fffbe6">
              <circle cx="240" cy="96" r="1.7"/>
              <circle cx="280" cy="111" r="1"/>
              <circle cx="256" cy="120" r="1"/>
              <circle cx="231" cy="49" r="1"/>
            </g>
          </g>
          <g class="print front">
            <use href="#paper"/>
            <path fill="url(#sky)" d="M141 34h158v158H141z"/>
            <path fill="#fffdf1" d="M141 119v-19q7 -15 20 -10q7 -20 26 -9q6 4 7 13q14 -4 20 10q9 -3 17 8z"/>
            <path fill="#fffefa" opacity=".83" d="M242 110q6 -11 16 -9q4 -11 16 -10q14 -1 17 14q6 -2 8 2v3z"/>
            <path fill="#fff7df" d="M141 126l90 -1 -90 3zM255 116l44 -1v3z"/>
            <path fill="#3463cf" d="M141 141l30 -3 36 -10 22 5 19 -4 13 4 38 -12v71H141z"/>
            <path fill="#183997" d="M141 143q35 -6 74 0t84 -8v57H141z"/>
            <path fill="#14244f" d="M141 177q42 -27 81 -21t77 -5v41H141z"/>
            <path fill="#fff" opacity=".85" d="M226 75q5 -1 9 3q2 -5 9 -7q-6 4 -9 10q-4 -4 -9 -6"/>
            <use href="#star" x="216" y="58" fill="#fff8dc" transform="translate(108 29) scale(.5)"/>
          </g>
          <use class="glint" href="#star" x="391" y="53" fill="#244bc8"/>
          <use class="glint" href="#star" x="47" y="215" fill="#fa6030"/>
        </svg>
        <h1>배우 이주승 아카이브 2.0</h1>
        <p lang="en">coming soon</p>
      </div>
      <button type="button" hidden aria-label="로고 애니메이션 일시 정지">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
          <path class="pause" d="M4 3h3.5v12H4zm6.5 0H14v12h-3.5z"/>
          <path class="play" d="M5 2l11 7-11 7z"/>
        </svg>
      </button>
    </main>
    <script>
      const main = document.querySelector('main');
      const button = main.querySelector('button');
      const motion = matchMedia('(prefers-reduced-motion: no-preference)');
      function syncMotion() {
        button.hidden = !motion.matches;
        main.classList.toggle('moving', motion.matches);
      }
      button.addEventListener('click', () => {
        const paused = main.classList.toggle('paused');
        button.setAttribute('aria-label', paused ? '로고 애니메이션 재생' : '로고 애니메이션 일시 정지');
      });
      motion.addEventListener('change', syncMotion);
      syncMotion();
    </script>
  </body>
</html>`;
