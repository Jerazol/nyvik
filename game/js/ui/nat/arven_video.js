// The video call with the gene lab (naturfag 10, akt 2 «Arven», q5): a 2D picture of a laptop on the
// classroom bench, showing the researcher in her lab – there is no 3D lab. Returned as an SVG data URL
// for ui.picture(). `name` and `place` are written on the call's name bar.
export function laptopPicture({ name, place, live = 'LIVE' }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
  <defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8dcd4"/><stop offset="1" stop-color="#a8a898"/></linearGradient>
  <linearGradient id="lab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f0f4"/><stop offset="1" stop-color="#c8d8e0"/></linearGradient></defs>
  <rect width="640" height="360" fill="url(#w)"/>
  <rect x="0" y="292" width="640" height="68" fill="#7a5a3a"/>
  <!-- laptop -->
  <rect x="118" y="22" width="404" height="262" rx="12" fill="#2a2e34"/>
  <rect x="132" y="36" width="376" height="232" fill="url(#lab)"/>
  <path d="M84 284 L556 284 L590 312 L50 312 Z" fill="#3a3e46"/><rect x="280" y="290" width="80" height="6" rx="3" fill="#5a5e66"/>
  <!-- the lab behind her: shelves, bottles, a fume hood and a sequencing machine -->
  <rect x="140" y="58" width="120" height="6" fill="#9aa8b0"/><rect x="140" y="100" width="120" height="6" fill="#9aa8b0"/>
  <g fill="#7ab0d0"><rect x="148" y="40" width="10" height="18" rx="2"/><rect x="164" y="44" width="8" height="14" rx="2"/><rect x="178" y="38" width="12" height="20" rx="2"/></g>
  <g fill="#c8a050"><rect x="200" y="84" width="10" height="16" rx="2"/><rect x="216" y="80" width="12" height="20" rx="2"/><rect x="234" y="86" width="9" height="14" rx="2"/></g>
  <rect x="392" y="52" width="104" height="92" rx="4" fill="#f4f8f8" stroke="#9aa8b0" stroke-width="3"/>
  <rect x="402" y="62" width="84" height="40" fill="#cfe4ec"/>
  <g stroke="#4a8a5a" stroke-width="3"><path d="M408 130 l8 -14 l8 14 l8 -14 l8 14 l8 -14 l8 14 l8 -14 l8 14"/></g>
  <!-- Nadia: a lab coat, glasses, hair in a bun -->
  <path d="M248 268 Q250 196 320 190 Q390 196 392 268 Z" fill="#f4f4f4" stroke="#c8ccd0" stroke-width="2"/>
  <path d="M306 192 L320 232 L334 192" fill="#3a5a8a"/>
  <rect x="306" y="160" width="28" height="34" fill="#b87a52"/>
  <circle cx="320" cy="132" r="40" fill="#c8946c"/>
  <path d="M280 128 Q282 86 320 86 Q360 86 360 128 Q352 104 320 102 Q290 104 280 128Z" fill="#1a1410"/>
  <circle cx="320" cy="80" r="16" fill="#1a1410"/>
  <g fill="none" stroke="#2a2a2a" stroke-width="3"><circle cx="304" cy="134" r="10"/><circle cx="336" cy="134" r="10"/><path d="M314 134 L326 134"/></g>
  <circle cx="304" cy="134" r="3" fill="#2a1a10"/><circle cx="336" cy="134" r="3" fill="#2a1a10"/>
  <path d="M308 154 Q320 162 332 154" fill="none" stroke="#7a3a2a" stroke-width="3" stroke-linecap="round"/>
  <!-- the call's interface: name bar, live dot and the class in the small window -->
  <rect x="140" y="236" width="230" height="26" rx="6" fill="rgba(20,24,30,.72)"/>
  <text x="152" y="254" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#fff">${name} · ${place}</text>
  <circle cx="148" cy="224" r="5" fill="#e04a3a"/><text x="158" y="229" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#e04a3a">${live}</text>
  <rect x="420" y="196" width="80" height="62" rx="4" fill="#4a5a4a" stroke="#fff" stroke-width="2"/>
  <g fill="#d8b090"><circle cx="444" cy="222" r="7"/><circle cx="464" cy="218" r="7"/><circle cx="482" cy="224" r="7"/></g>
  <g fill="#3a4a6a"><rect x="436" y="230" width="16" height="22" rx="6"/><rect x="456" y="226" width="16" height="26" rx="6"/><rect x="474" y="232" width="16" height="20" rx="6"/></g>
</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
