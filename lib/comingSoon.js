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
        display: grid;
        place-items: center;
        min-height: 100vh;
        min-height: 100svh;
        padding: 1rem;
        text-align: center;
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
      .print {
        transform-origin: 220px 130px;
        filter: drop-shadow(0 2px 3px #3525091c) drop-shadow(0 9px 10px #392a1515);
      }
      .left { --open: translate(-166px, 8px) rotate(-9deg); --closed: rotate(-6deg); }
      .right { --open: translate(166px, 8px) rotate(9deg); --closed: rotate(6deg); }
      .front { --open: translateY(-8px) rotate(-3deg); --closed: translateY(4px); }
      .print { transform: var(--open); }
      .glint { transform-box: fill-box; transform-origin: center; }
      @keyframes fan {
        0%, 24%, 94%, 100% { transform: var(--open); }
        55%, 63% { transform: var(--closed); }
      }
      @keyframes shimmer {
        0%, 100% { opacity: .65; transform: scale(.85); }
        14%, 89% {
          opacity: 1;
          transform: scale(1.06);
          filter: brightness(1.25) drop-shadow(0 0 3px #80bcff);
        }
        31%, 78% { opacity: .35; transform: scale(.62); }
        46%, 66% { opacity: 0; transform: scale(.3); }
      }
      @media (prefers-reduced-motion: no-preference) {
        .print { animation: fan 4s cubic-bezier(.65, 0, .28, 1) infinite; }
        .glint { animation: shimmer 4s ease-in-out infinite; }
        .glint:last-child { animation-delay: -.32s; }
      }
    </style>
  </head>
  <body>
    <main>
      <div>
        <svg class="photos" viewBox="-46 -4 532 280" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <rect id="paper" x="130" y="23" width="180" height="212" rx="4" fill="#fffefa"/>
            <path id="star" d="M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12"/>
          </defs>
          <g class="print left">
            <rect x="134" y="23" width="172" height="212" rx="4" fill="#fffefa"/>
            <image href="${left}" x="144" y="33" width="152" height="190"/>
          </g>
          <g class="print right">
            <rect x="144" y="23" width="152" height="212" rx="4" fill="#fffefa"/>
            <image href="${right}" x="154" y="33" width="132" height="190"/>
          </g>
          <g class="print front">
            <use href="#paper"/>
            <image href="${front}" x="141" y="34" width="158" height="158"/>
          </g>
          <use class="glint" href="#star" x="408" y="18" fill="#315bca"/>
          <use class="glint" href="#star" x="29" y="263" fill="#659de9"/>
        </svg>
        <h1>이주승 아카이브 2.0</h1>
        <p lang="en">coming soon</p>
      </div>
    </main>
  </body>
</html>`;
