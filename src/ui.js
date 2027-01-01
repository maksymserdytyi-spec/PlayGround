import { HEROES, CARS, EXTRAS, RIVALS, REWARDS, RACE, getHero, getCar, getExtra, formatMoney } from './data.js';

let uidCounter = 0;
const nextUid = () => 'u' + (++uidCounter);

/* ================================================================== */
/*  SVG icons                                                          */
/* ================================================================== */
export const ICONS = {
  logo: `<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9ff6a"/><stop offset="1" stop-color="#2bd6a5"/></linearGradient></defs><path d="M24 3 42 12v18c0 8-8 13-18 15C14 43 6 38 6 30V12L24 3Z" fill="rgba(6,24,19,.72)" stroke="url(#lg1)" stroke-width="2"/><path d="M14 31c2-8 6-12 10-12s8 4 10 12" fill="none" stroke="url(#lg1)" stroke-width="2.6" stroke-linecap="round"/><path d="M24 19v-6m0 0-5 3m5-3 5 3" stroke="#e9ff6a" stroke-width="2.4" stroke-linecap="round" fill="none"/><circle cx="24" cy="31" r="2.6" fill="#e9ff6a"/></svg>`,
  coin: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f6c343"/><circle cx="12" cy="12" r="7.6" fill="none" stroke="#9a6412" stroke-width="1.3" opacity=".7"/><path d="M12 7v10m2.6-7.4c-.5-.8-1.4-1.2-2.6-1.2-1.6 0-2.7.8-2.7 2 0 2.8 5.6 1.3 5.6 4.1 0 1.3-1.2 2.1-2.9 2.1-1.3 0-2.3-.5-2.8-1.4" fill="none" stroke="#6f4508" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  soundOn: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.4l4.6 3.8V5.7L7.4 9.5H4Z" fill="currentColor"/><path d="M15.5 8.8a4.8 4.8 0 0 1 0 6.4M18 6.3a8.4 8.4 0 0 1 0 11.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  soundOff: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.4l4.6 3.8V5.7L7.4 9.5H4Z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`,
  fullscreen: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pause: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.3" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1.3" fill="currentColor"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.85l11-6.8a1 1 0 0 0 0-1.7l-11-6.8A1 1 0 0 0 8 5.2Z" fill="currentColor"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19.5 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2 5 13.4h5.4L9.8 22 19 10.3h-5.7L13.5 2Z" fill="currentColor"/></svg>`,
  flag: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4m0 0c4-2.4 7 2 13 0v8.5c-6 2.5-9-2.4-13 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v4.5a5 5 0 0 1-10 0V4Z" fill="currentColor"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5A3.5 3.5 0 0 1 16.5 11M12 13.5V18m-4 2h8m-6-2h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  gift: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="2" fill="currentColor"/><path d="M3 6.5h18v3H3zM12 6.5V20M12 6.5C10.5 3 6 3.2 6 5.5s4.5 1 6 1Zm0 0c1.5-3.5 6-3.3 6-1s-4.5 1-6 1Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
  reset: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.8v4.4h4.4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  info: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v5m0-8.4v.2" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>`,
  wheel: `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="50" cy="50" r="14" fill="currentColor"/><path d="M50 64v22M50 62 20 41M50 62l30-19" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/></svg>`
};

/* ================================================================== */
/*  Illustrated thumbnails (crisp inline SVG)                          */
/* ================================================================== */
export function thumbHero(id) {
  const u = nextUid();
  if (id === 'ron') {
    return `<svg viewBox="0 0 120 120" role="img" aria-label="Рон">
      <defs>
        <linearGradient id="${u}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d3852"/><stop offset="1" stop-color="#071d2c"/></linearGradient>
        <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#56b9ff"/><stop offset="1" stop-color="#1f6fc4"/></linearGradient>
        <radialGradient id="${u}c" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#d8f4ff"/><stop offset="1" stop-color="#9ed7ea"/></radialGradient>
      </defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#${u}a)"/>
      <circle cx="92" cy="28" r="26" fill="#37c8b5" opacity=".14"/>
      <path d="M18 78c-8-14-6-27 4-37 3 13 10 22 19 27Z" fill="#2f8ddb"/>
      <path d="M102 78c8-14 6-27-4-37-3 13-10 22-19 27Z" fill="#3ea6e8"/>
      <path d="M42 28c4-14 32-14 36 0 2 7-6 11-18 11s-20-4-18-11Z" fill="#4bb2f2"/>
      <ellipse cx="60" cy="70" rx="42" ry="36" fill="url(#${u}b)"/>
      <ellipse cx="60" cy="88" rx="27" ry="19" fill="url(#${u}c)"/>
      <ellipse cx="42" cy="55" rx="11" ry="12" fill="#fff"/><ellipse cx="78" cy="55" rx="11" ry="12" fill="#fff"/>
      <circle cx="44" cy="57" r="6" fill="#f2a42c"/><circle cx="76" cy="57" r="6" fill="#f2a42c"/>
      <circle cx="44" cy="57" r="3" fill="#101417"/><circle cx="76" cy="57" r="3" fill="#101417"/>
      <circle cx="42" cy="55" r="1.4" fill="#fff"/><circle cx="74" cy="55" r="1.4" fill="#fff"/>
      <path d="M31 44c6-5 14-5 20-1M89 44c-6-5-14-5-20-1" fill="none" stroke="#133660" stroke-width="5" stroke-linecap="round"/>
      <path d="M40 82c5-7 13-9 20-5 7-4 15-2 20 5-5 4-13 3-20-1-7 4-15 5-20 1Z" fill="#ff8e7e"/>
      <ellipse cx="60" cy="86" rx="10" ry="4" fill="#521b2d" opacity=".75"/>
      <path d="M18 47c25-12 59-12 84 0" fill="none" stroke="#e12c30" stroke-width="8" stroke-linecap="round"/>
      <path d="M22 46c-6-1-10 3-11 9m13-7c-5 1-8 6-7 12" fill="none" stroke="#b61c23" stroke-width="4" stroke-linecap="round"/>
      <path d="M26 70c-2 5-2 10 0 15M94 70c2 5 2 10 0 15" fill="none" stroke="#164a80" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Іра">
      <defs>
        <linearGradient id="${u}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#204a33"/><stop offset="1" stop-color="#0b2019"/></linearGradient>
        <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe59a"/><stop offset="1" stop-color="#e0a63a"/></linearGradient>
        <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb371"/><stop offset="1" stop-color="#1e7c46"/></linearGradient>
        <linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd37a"/><stop offset="1" stop-color="#e8a520"/></linearGradient>
      </defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#${u}a)"/>
      <circle cx="24" cy="26" r="28" fill="#9dff7a" opacity=".1"/>
      <ellipse cx="78" cy="62" rx="23" ry="30" fill="url(#${u}b)"/>
      <path d="M82 62c14 2 23 14 24 34-9-5-17-15-20-28Z" fill="#e8b449"/>
      <ellipse cx="60" cy="61" rx="27" ry="31" fill="#f2b891"/>
      <path d="M30 56c-2-24 13-42 31-42 18 0 30 17 29 41-8-15-18-22-31-22-11 0-21 8-29 23Z" fill="url(#${u}b)"/>
      <path d="M34 48c10 4 17 12 21 23-10-2-19-9-24-17Z" fill="#f8d77e"/>
      <path d="M86 46c-9 5-15 12-18 23 9-2 16-9 21-17Z" fill="#edc05d"/>
      <ellipse cx="47" cy="63" rx="4.6" ry="5.4" fill="#fff"/><ellipse cx="72" cy="63" rx="4.6" ry="5.4" fill="#fff"/>
      <circle cx="47.5" cy="63.5" r="2.8" fill="#3298ca"/><circle cx="72.5" cy="63.5" r="2.8" fill="#3298ca"/>
      <circle cx="47.5" cy="63.5" r="1.5" fill="#101417"/><circle cx="72.5" cy="63.5" r="1.5" fill="#101417"/>
      <path d="M40 54c4-2 9-2 12 0M69 54c4-2 9-2 12 0" fill="none" stroke="#9a6b33" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M55 82c3-2.6 8-2.6 11 0-2 4-9 4-11 0Z" fill="#d9526b"/>
      <circle cx="39" cy="74" r="4.2" fill="#f08c8c" opacity=".4"/><circle cx="81" cy="74" r="4.2" fill="#f08c8c" opacity=".4"/>
      <path d="M31 112c2-18 13-27 29-27s27 9 29 27Z" fill="url(#${u}c)"/>
      <path d="M51 86c3 7 15 7 18 0l-4 12H55Z" fill="#f2b891"/>
      <path d="M53 90c2 4 11 4 13 0l-2 24H55Z" fill="#2f9a5c"/>
      <path d="M35 24 40 13l7 8 8-13 8 13 7-8 5 11 5-4-3 12H33l-3-12Z" fill="url(#${u}d)" stroke="#9c6a0e" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="60" cy="28" r="3" fill="#e41f45"/><circle cx="44" cy="29" r="2.2" fill="#1fd688"/><circle cx="76" cy="29" r="2.2" fill="#1fd688"/>
    </svg>`;
}

export function thumbCar(id) {
  const u = nextUid();
  if (id === 'red') {
    return `<svg viewBox="0 0 210 104" role="img" aria-label="Ред">
      <defs>
        <linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7dde1"/><stop offset="1" stop-color="#7d878f"/></linearGradient>
        <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f24a42"/><stop offset="1" stop-color="#b51d24"/></linearGradient>
      </defs>
      <ellipse cx="105" cy="91" rx="88" ry="8" fill="#000" opacity=".35"/>
      <path d="M24 74c-3-11 1-20 8-23l23-6 18-23c6-7 14-10 24-10h29c14 0 26 8 34 20l16 8c10 5 15 13 13 25l-2 9H25Z" fill="url(#${u}a)" stroke="#4c555c" stroke-width="2"/>
      <path d="M59 46h108c-8-12-17-19-30-19H74c-8 0-12 8-15 19Z" fill="#11242c"/>
      <path d="M106 27v19H59" fill="none" stroke="#7f8a92" stroke-width="3"/>
      <path d="M62 53h52l-8 14H61Z" fill="#ffd166" opacity=".85"/>
      <path d="M124 53h36l7 12h-45Z" fill="#ffd166" opacity=".85"/>
      <path d="M24 68c20-7 42-10 62-10 17 0 38 3 63 11l-3 12H27Z" fill="url(#${u}b)"/>
      <path d="M72 49c25-4 55-4 86 2l3 8c-30-6-61-6-92-1Z" fill="url(#${u}b)"/>
      <rect x="147" y="64" width="47" height="10" rx="4" fill="#161b1c"/>
      <circle cx="174" cy="71" r="8" fill="#fff4c7" stroke="#c7ced3" stroke-width="2.5"/>
      <circle cx="58" cy="80" r="17" fill="#131516" stroke="#2d3337" stroke-width="2"/>
      <circle cx="154" cy="80" r="17" fill="#131516" stroke="#2d3337" stroke-width="2"/>
      <circle cx="58" cy="80" r="9" fill="#c7d0d6" stroke="#707a80" stroke-width="2"/>
      <circle cx="154" cy="80" r="9" fill="#c7d0d6" stroke="#707a80" stroke-width="2"/>
      <path d="M58 71v18M49 80h18M154 71v18M145 80h18" stroke="#606a70" stroke-width="2.2"/>
      <rect x="14" y="70" width="22" height="8" rx="4" fill="#b91f26"/>
      <rect x="12" y="80" width="10" height="11" rx="4" fill="#dfe5e8"/>
      <rect x="196" y="70" width="12" height="8" rx="4" fill="#b91f26"/>
      <path d="M114 38c-10 0-15 9-12 19 2 7 7 10 12 10 4 0 6-3 6-7v-15c0-5-2-7-6-7Z" fill="#f2ead4" stroke="#9c917a" stroke-width="1.6"/>
      <circle cx="108" cy="46" r="3.2" fill="#1a1713"/><circle cx="118" cy="46" r="3.2" fill="#1a1713"/>
      <path d="M109 55h8m-4-2v5" stroke="#8d8168" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M97 53c3-5 9-4 9 2v13m15-15c-3-5-9-4-9 2v13" fill="none" stroke="#f2ead4" stroke-width="3.6" stroke-linecap="round"/>
      <circle cx="144" cy="57" r="10" fill="#f2ead4" stroke="#9c917a" stroke-width="1.6"/>
      <circle cx="140.5" cy="56" r="2.8" fill="#1a1713"/><circle cx="147.5" cy="56" r="2.8" fill="#1a1713"/>
      <path d="M143 60v4m-2.5 1h5" stroke="#8d8168" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M133 67h22" stroke="#f2ead4" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="92" y="88" width="27" height="8" rx="2" fill="#f1eee2" stroke="#3d4540" stroke-width="1.4"/>
      <text x="105.5" y="94.6" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="6.4" fill="#181d1b">RED 73</text>
    </svg>`;
  }
  return `<svg viewBox="0 0 210 104" role="img" aria-label="Лі-Лі">
      <defs>
        <linearGradient id="${u}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a858f0"/><stop offset=".55" stop-color="#7b2fd0"/><stop offset="1" stop-color="#4b1790"/></linearGradient>
        <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff5df"/><stop offset="1" stop-color="#d9bd94"/></linearGradient>
      </defs>
      <ellipse cx="105" cy="92" rx="90" ry="8" fill="#000" opacity=".35"/>
      <path d="M20 76c-3-11 3-19 12-22l35-9c12-3 23-4 33-4 15 0 32 3 50 9l25 8c10 4 14 12 12 23l-2 5H22Z" fill="url(#${u}a)" stroke="#3c1175" stroke-width="2"/>
      <path d="M66 43c8-5 17-7 28-7s20 2 27 6l5-2c4-1 5 2 2 4l-6 3-5 3H75l-6-5c-4-2-3-4-3-2Z" fill="#e9c9ff" opacity=".22"/>
      <path d="M91 55c-3 6-8 10-12 11h27c-3-3-4-8-3-12Z" fill="#f1dfc2"/>
      <path d="M101 43h11l5 16-8 3Z" fill="#cfe6ec" opacity=".75"/>
      <path d="M104 43c1-9 5-14 10-16h6c6 2 10 7 11 16Z" fill="none" stroke="#e8eef0" stroke-width="3"/>
      <path d="M127 36c7 1 12 4 16 8" fill="none" stroke="#e8eef0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M96 65h42l3 8H95Z" fill="url(#${u}b)"/>
      <path d="M78 68c16-4 36-5 58-2l9 3-2 10H78Z" fill="#6322b3" opacity=".8"/>
      <rect x="16" y="73" width="24" height="8" rx="4" fill="#e9eef0"/>
      <rect x="190" y="71" width="17" height="8" rx="4" fill="#e9eef0"/>
      <rect x="9" y="78" width="9" height="13" rx="4" fill="#f3f6f7"/>
      <rect x="197" y="76" width="9" height="13" rx="4" fill="#f3f6f7"/>
      <circle cx="56" cy="80" r="18" fill="#131516" stroke="#2d3337" stroke-width="2"/>
      <circle cx="156" cy="80" r="18" fill="#131516" stroke="#2d3337" stroke-width="2"/>
      <circle cx="56" cy="80" r="12.5" fill="none" stroke="#f2e6cf" stroke-width="2.6"/>
      <circle cx="156" cy="80" r="12.5" fill="none" stroke="#f2e6cf" stroke-width="2.6"/>
      <circle cx="56" cy="80" r="10" fill="#eef1f2" stroke="#8c969c" stroke-width="1.8"/>
      <circle cx="156" cy="80" r="10" fill="#eef1f2" stroke="#8c969c" stroke-width="1.8"/>
      <path d="M56 71v18M47 80h18M49 73l14 14M63 73 49 87M156 71v18M147 80h18M149 73l14 14M163 73l-14 14" stroke="#8a949a" stroke-width="1.8"/>
      <circle cx="158" cy="68" r="7.5" fill="#fff4c7" stroke="#e8eef0" stroke-width="2.4"/>
      <path d="M40 73h24M140 73h27" stroke="#f0d9ff" stroke-width="2" opacity=".7"/>
      <g fill="#8d3de6">
        <circle cx="72" cy="61" r="5.5"/><circle cx="81" cy="58" r="4.6"/><circle cx="64" cy="66" r="3.8"/><circle cx="29" cy="76" r="4.8"/><circle cx="200" cy="75" r="4.2"/>
      </g>
      <g fill="#b67aff"><circle cx="72" cy="61" r="2.2"/><circle cx="81" cy="58" r="1.8"/><circle cx="64" cy="66" r="1.5"/><circle cx="29" cy="76" r="1.9"/><circle cx="200" cy="75" r="1.6"/></g>
      <g fill="#ffd64a"><circle cx="72" cy="61" r="1.2"/><circle cx="81" cy="58" r="1"/><circle cx="29" cy="76" r="1.1"/></g>
      <g fill="#8d3de6"><circle cx="94" cy="55" r="4.6"/><circle cx="174" cy="60" r="4.4"/><circle cx="185" cy="66" r="3.8"/></g>
      <g fill="#c698ff"><circle cx="94" cy="55" r="1.9"/><circle cx="174" cy="60" r="1.8"/><circle cx="185" cy="66" r="1.5"/></g>
    </svg>`;
}

export function thumbExtra(id) {
  const u = nextUid();
  if (id === 'nitro') {
    return `<svg viewBox="0 0 120 120" role="img" aria-label="Нітро-балон">
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c2010"/><stop offset="1" stop-color="#1a110b"/></linearGradient>
      <linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c86ff"/><stop offset=".5" stop-color="#7ed0ff"/><stop offset="1" stop-color="#1c58d8"/></linearGradient></defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#${u}a)"/>
      <circle cx="60" cy="64" r="40" fill="#ff9a3d" opacity=".14"/>
      <g transform="rotate(-24 60 64)">
        <rect x="45" y="32" width="30" height="68" rx="14" fill="url(#${u}b)" stroke="#0c2d66" stroke-width="2.5"/>
        <rect x="50" y="20" width="20" height="15" rx="4" fill="#d9e2e8"/>
        <rect x="53" y="10" width="14" height="12" rx="3" fill="#cfd8de"/>
        <rect x="59" y="4" width="2.6" height="8" fill="#ffd15a"/>
        <rect x="45" y="54" width="30" height="11" fill="#ffd34a"/>
        <path d="M52 58.5h3m4 0h3m4 0h3" stroke="#1b1b1b" stroke-width="2.4"/>
        <ellipse cx="54" cy="44" rx="4" ry="11" fill="#fff" opacity=".45"/>
        <text x="60" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="12" fill="#fff">N₂O</text>
      </g>
      <path d="M92 84c5-4 11-6 18-6-5 4-7 8-7 13-5-1-9-3-11-7Z" fill="#ffb24a"/>
      <path d="M88 95c4-2 9-2 13 0-4 3-9 3-13 0Z" fill="#ffe08a"/>
    </svg>`;
  }
  if (id === 'tires') {
    return `<svg viewBox="0 0 120 120" role="img" aria-label="Турбо-шини">
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#10382b"/><stop offset="1" stop-color="#071c16"/></linearGradient>
      <radialGradient id="${u}b" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#5a6268"/><stop offset="1" stop-color="#16191b"/></radialGradient></defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#${u}a)"/>
      <circle cx="60" cy="62" r="41" fill="url(#${u}b)" stroke="#0c0e0f" stroke-width="3"/>
      <g stroke="#2c3135" stroke-width="5" stroke-linecap="round"><path d="M60 23v8M60 93v8M21 62h8M91 62h8M32 34l6 6M82 84l6 6M88 34l-6 6M38 84l-6 6"/></g>
      <circle cx="60" cy="62" r="24" fill="#c9d1d6" stroke="#6e777c" stroke-width="3"/>
      <circle cx="60" cy="62" r="19" fill="#1c2226"/>
      <g stroke="#d9e0e4" stroke-width="6" stroke-linecap="round"><path d="M60 62V45M60 62l-13 9M60 62l15 6"/></g>
      <circle cx="60" cy="62" r="6.5" fill="#f0c635"/>
      <path d="M28 92c10 6 22 8 32 8s23-2 33-8" fill="none" stroke="#59d68a" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Легка рама">
      <defs><linearGradient id="${u}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f3341"/><stop offset="1" stop-color="#071a22"/></linearGradient>
      <linearGradient id="${u}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8f4ff"/><stop offset="1" stop-color="#3bb8f0"/></linearGradient></defs>
      <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#${u}a)"/>
      <path d="M60 18 86 32v30c0 20-13 34-26 42-13-8-26-22-26-42V32Z" fill="#0e2d3a" stroke="#5ac8ff" stroke-width="2.4" opacity=".9"/>
      <path d="M66 28 39 66h18l-5 30 30-43H63l3-25Z" fill="url(#${u}b)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M28 46h-9M28 62h-12M92 46h9M92 62h12" stroke="#5ac8ff" stroke-width="3" stroke-linecap="round" opacity=".65"/>
    </svg>`;
}

function miniHero(id) { return `<span class="mini-avatar ${id}">${thumbHero(id)}</span>`; }
function miniCar(id) { return `<span class="mini-car">${thumbCar(id)}</span>`; }

/* ================================================================== */
/*  Stepper / wallet / cards / info panel                              */
/* ================================================================== */
const STEP_LABELS = ['Герой', 'Машина', 'Додатково', 'Гонка'];

export function stepperHTML(state) {
  return STEP_LABELS.map((label, i) => {
    const active = i === state.step;
    const done = i < state.step;
    const reachable = i <= state.maxStep;
    return `<button type="button" class="step ${active ? 'active' : ''} ${done ? 'done' : ''}" data-action="goto" data-step="${i}" ${active ? 'aria-current="step"' : ''} ${(!reachable || active) ? 'disabled' : ''}>
      <span class="step-num">${done ? ICONS.check : (i + 1)}</span><span class="step-label">${label}</span>
    </button>`;
  }).join('<span class="step-line" aria-hidden="true"></span>');
}

function statBars(stats, accent) {
  return `<div class="stats">${stats.map(s => `
    <div class="stat">
      <div class="stat-head"><span>${s.label}</span><b>${s.display}</b></div>
      <div class="stat-track"><i style="width:${Math.round(s.value * 100)}%; background:${accent}"></i></div>
    </div>`).join('')}</div>`;
}

export function infoPanelHTML(state) {
  let html = '';
  if (state.step === 0) {
    const h = getHero(state.hero);
    html = `
      <div class="panel-eyebrow"><span class="eyebrow-dot"></span>КРОК 1 ІЗ 4 · ГЕРОЙ</div>
      <h1 class="panel-title">Обери героя</h1>
      <div class="sel-head">
        <div class="sel-main"><span class="sel-kicker">Герой</span><h2 class="sel-name">${h.name}</h2></div>
        <span class="sel-role" style="--role-color:${h.color}">${h.role}</span>
      </div>
      <p class="sel-tagline">${h.tagline}</p>
      <p class="sel-desc">${h.description}</p>
      <div class="perk"><span class="perk-icon">${ICONS.bolt}</span><span>${h.perk}</span></div>
      ${statBars(h.stats, h.accent)}
      <div class="panel-actions">
        <button type="button" class="cta primary" data-action="next"><span>Далі</span>${ICONS.arrowRight}</button>
      </div>`;
  } else if (state.step === 1) {
    const c = getCar(state.car);
    const owned = state.owned[c.id];
    const canAfford = state.wallet >= c.price;
    let cta = '';
    if (c.price === 0 || owned) {
      cta = `<button type="button" class="cta primary" data-action="next"><span>Далі</span>${ICONS.arrowRight}</button>`;
    } else if (canAfford) {
      cta = `<button type="button" class="cta primary buy" data-action="buy"><span>Купити «${c.name}»</span><b>${formatMoney(c.price)}</b></button>`;
    } else {
      cta = `<button type="button" class="cta primary" disabled><span>Потрібно ще ${formatMoney(c.price - state.wallet)}</span>${ICONS.lock}</button>`;
    }
    html = `
      <div class="panel-eyebrow"><span class="eyebrow-dot"></span>КРОК 2 ІЗ 4 · МАШИНА</div>
      <h1 class="panel-title">Обери машину</h1>
      <div class="sel-head">
        <div class="sel-main"><span class="sel-kicker">${c.model}</span><h2 class="sel-name">${c.name}</h2></div>
        <span class="speed-badge"><b>${c.speedKmh}</b><small>км/год</small></span>
      </div>
      <p class="sel-tagline">${c.tagline}</p>
      <p class="sel-desc">${c.description}</p>
      <div class="perk"><span class="perk-icon">${ICONS.bolt}</span><span>${c.perk}</span></div>
      ${statBars(c.stats, c.accent)}
      <div class="price-line">
        ${c.price === 0
        ? `<span class="price-tag free">${ICONS.gift} Бесплатно для тебе</span>`
        : owned ? `<span class="price-tag owned">${ICONS.check} Уже в гаражі</span>`
          : `<span class="price-tag ${canAfford ? 'afford' : 'expensive'}">${ICONS.coin} Ціна: <b>${formatMoney(c.price)}</b></span>`}
        <span class="garage-note">${owned || c.price === 0 ? 'Готова до старту' : (canAfford ? 'Купуй — і вперед!' : 'Заробляй у гонках: $10–55 за раунд')}</span>
      </div>
      <div class="panel-actions">
        <button type="button" class="cta ghost" data-action="back" aria-label="Назад">${ICONS.arrowLeft}</button>
        ${cta}
      </div>`;
  } else if (state.step === 2) {
    const x = getExtra(state.extra);
    html = `
      <div class="panel-eyebrow"><span class="eyebrow-dot"></span>КРОК 3 ІЗ 4 · ДОДАТКОВЕ</div>
      <h1 class="panel-title">Спорядження</h1>
      <div class="sel-head">
        <div class="sel-main"><span class="sel-kicker">${x.model}</span><h2 class="sel-name">${x.name}</h2></div>
        <span class="extra-badge" style="--ex-color:${x.color}">${thumbExtra(x.id)}</span>
      </div>
      <p class="sel-tagline">${x.tagline}</p>
      <p class="sel-desc">${x.description}</p>
      <div class="perk"><span class="perk-icon">${ICONS.bolt}</span><span>${x.perk}</span></div>
      ${statBars(x.stats, x.accent)}
      <div class="panel-actions">
        <button type="button" class="cta ghost" data-action="back" aria-label="Назад">${ICONS.arrowLeft}</button>
        <button type="button" class="cta primary" data-action="next"><span>До старту</span>${ICONS.arrowRight}</button>
      </div>`;
  } else {
    const h = getHero(state.hero), c = getCar(state.car), x = getExtra(state.extra);
    html = `
      <div class="panel-eyebrow"><span class="eyebrow-dot"></span>КРОК 4 ІЗ 4 · ГОТОВНІСТЬ</div>
      <h1 class="panel-title">Готуйся до гонки</h1>
      <div class="ready-grid">
        <div class="ready-row"><span class="ready-ico">${ICONS.flag}</span><div><small>Траса</small><b>«Серце джунглів»</b></div><em>${RACE.laps} кола</em></div>
        <div class="ready-row"><span class="ready-ico">${ICONS.trophy}</span><div><small>Заїзд</small><b>6 гонщиків</b></div><em>1 ти + 5 ботів</em></div>
        <div class="ready-row highlight"><span class="ready-ico">${ICONS.coin}</span><div><small>Нагорода за раунд</small><b>$10–55</b></div><em>за місцем</em></div>
      </div>
      <div class="loadout">
        <div class="loadout-item">${miniHero(state.hero)}<div><small>Герой</small><b>${h.name}</b></div></div>
        <div class="loadout-item">${miniCar(state.car)}<div><small>Машина</small><b>${c.name}</b></div></div>
        <div class="loadout-item">${miniExtraIcon(state.extra)}<div><small>Додатково</small><b>${x.name}</b></div></div>
      </div>
      <div class="prizes">${REWARDS.map((r, i) => `<span class="prize ${i === 0 ? 'gold' : ''}"><i>${i + 1}</i>${formatMoney(r)}</span>`).join('')}</div>
      <div class="perk compact"><span class="perk-icon">${ICONS.info}</span><span>Керування: руль, газ і тормоз на екрані. Клавіатура: <b>W A S D / стрілки</b>, <b>Пробіл</b> — нітро, <b>R</b> — на трасу.</span></div>
      <div class="panel-actions">
        <button type="button" class="cta ghost" data-action="back" aria-label="Назад">${ICONS.arrowLeft}</button>
        <button type="button" class="cta primary start" data-action="start"><span>СТАРТ ГОНКИ</span>${ICONS.play}</button>
      </div>`;
  }
  return html;
}

function miniExtraIcon(id) {
  const x = getExtra(id);
  return `<span class="mini-extra" style="--ex-color:${x.color}">${thumbExtra(id)}</span>`;
}

export function dockLabel(state) {
  return ['Обери героя', 'Обери машину', 'Обери додаткове', 'Учасники заїзду'][state.step];
}

export function cardsHTML(state) {
  if (state.step === 0) {
    return HEROES.map((h, i) => `
      <button type="button" class="pick-card ${state.hero === h.id ? 'selected' : ''}" data-action="select-hero" data-id="${h.id}" aria-pressed="${state.hero === h.id}">
        <span class="pick-thumb hero-thumb">${thumbHero(h.id)}</span>
        <span class="pick-text"><span class="pick-kicker">Герой 0${i + 1}</span><strong>${h.name}</strong><small>${h.role}</small></span>
        <span class="pick-check">${ICONS.check}</span>
      </button>`).join('');
  }
  if (state.step === 1) {
    return CARS.map((c, i) => {
      const owned = state.owned[c.id] || c.price === 0;
      const afford = state.wallet >= c.price;
      const badge = owned
        ? `<span class="pick-badge owned">${ICONS.check} ${c.price === 0 ? 'У гаражі' : 'Куплено'}</span>`
        : `<span class="pick-badge ${afford ? 'price' : 'locked'}">${afford ? ICONS.coin : ICONS.lock} ${formatMoney(c.price)}</span>`;
      return `
      <button type="button" class="pick-card car-card ${state.car === c.id ? 'selected' : ''} ${(!owned && !afford) ? 'unaffordable' : ''}" data-action="select-car" data-id="${c.id}" aria-pressed="${state.car === c.id}">
        <span class="pick-thumb car-thumb">${thumbCar(c.id)}</span>
        <span class="pick-text"><span class="pick-kicker">Машина 0${i + 1} · ${c.speedKmh} км/год</span><strong>${c.name}</strong><small>${c.model}</small></span>
        ${badge}
        <span class="pick-check">${ICONS.check}</span>
      </button>`;
    }).join('');
  }
  if (state.step === 2) {
    return EXTRAS.map((x, i) => `
      <button type="button" class="pick-card extra-card ${state.extra === x.id ? 'selected' : ''}" data-action="select-extra" data-id="${x.id}" aria-pressed="${state.extra === x.id}">
        <span class="pick-thumb extra-thumb">${thumbExtra(x.id)}</span>
        <span class="pick-text"><span class="pick-kicker">Додаткове 0${i + 1}</span><strong>${x.name}</strong><small>${x.tagline}</small></span>
        <span class="pick-check">${ICONS.check}</span>
      </button>`).join('');
  }
  // lineup: player + 5 rivals
  const h = getHero(state.hero), c = getCar(state.car);
  const player = `<div class="lineup-card you">
      <span class="lineup-thumb">${state.car === 'lili' ? thumbCar('lili') : thumbCar('red')}</span>
      <span class="lineup-info"><small>Ти · слот 6</small><strong>${h.name} · ${c.name}</strong></span>
      <span class="lineup-badge">ТИ</span>
    </div>`;
  const rivals = RIVALS.map((r, i) => `<div class="lineup-card">
      <span class="lineup-thumb">${thumbCar(r.carModel)}</span>
      <span class="lineup-info"><small>${r.hero === 'ron' ? 'Рон' : 'Іра'} · слот ${i + 1}</small><strong>${r.name}</strong></span>
      <span class="lineup-num">${i + 1}</span>
    </div>`).join('');
  return player + rivals;
}

export function showcaseTagHTML(state) {
  if (state.step === 0) {
    const h = getHero(state.hero);
    return `<span class="tag-dot" style="background:${h.accent}"></span><div><strong>${h.name}</strong><small>${h.role} · 3D-модель</small></div>`;
  }
  if (state.step === 1 || state.step === 2) {
    const c = getCar(state.car), x = getExtra(state.extra);
    const extra = state.step === 2 ? `<span class="tag-extra">+ ${x.name}</span>` : '';
    return `<span class="tag-dot" style="background:${c.accent}"></span><div><strong>${c.name}</strong><small>${c.model} · ${c.speedKmh} км/год</small></div>${extra}`;
  }
  const h = getHero(state.hero), c = getCar(state.car);
  return `<span class="tag-dot" style="background:#e9ff6a"></span><div><strong>${h.name} × ${c.name}</strong><small>Слот 6 · готовий до старту</small></div>`;
}

export function syncText(html) { return html; }
