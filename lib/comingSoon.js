import { left, right, front } from './comingSoonPhotos';

// Self-contained so the maintenance response never needs the archive's scripts or assets.
export const comingSoonHtml = /* html */ `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#faf9f5">
    <title>이주승 아카이브 2.0 — coming soon</title>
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
        font-size: clamp(1.15rem, 2.6vmin, 1.55rem);
        font-weight: 600;
        letter-spacing: -.045em;
        word-spacing: .07em;
        line-height: 1.5;
        word-break: keep-all;
      }
      p {
        margin: .25em 0 0;
        color: #2049bb;
        font: italic clamp(1.4rem, 3.15vmin, 1.9rem)/1.2
          "Times New Roman", "Liberation Serif", "Noto Serif", serif;
        letter-spacing: -.025em;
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
      .left { --open: translate(-126px, 8px) rotate(-12deg); --closed: rotate(-6deg); }
      .right { --open: translate(126px, 8px) rotate(12deg); --closed: rotate(6deg); }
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
        <svg class="photos" viewBox="-28 -4 496 280" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <rect id="paper" x="130" y="23" width="180" height="212" rx="4" fill="#fffefa"/>
            <path id="star" d="M0 -17Q1 -1 13 0Q1 1 0 17Q-1 1 -13 0Q-1 -1 0 -17"/>
          </defs>
          <g class="print left">
            <use href="#paper"/>
            <image href="${left}" x="141" y="34" width="158" height="158"/>
          </g>
          <g class="print right">
            <use href="#paper"/>
            <image href="${right}" x="141" y="34" width="158" height="158"/>
          </g>
          <g class="print front">
            <use href="#paper"/>
            <image href="${front}" x="141" y="34" width="158" height="158"/>
          </g>
          <use class="glint" href="#star" x="443" y="32" fill="#244bc8"/>
          <use class="glint" href="#star" x="-3" y="223" fill="#fa6030"/>
        </svg>
        <h1>이주승 아카이브 2.0</h1>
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
