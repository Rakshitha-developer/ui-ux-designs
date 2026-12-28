/* =====================================================================
   Rakshitha Reegan — Sunlit 3D Edition Portfolio (v17)
   3D Faceted Frosted-Glass Artworks · Infinite Scroll Feel · Vanilla JS
   ===================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, min, max) { return Math.min(Math.max(v, min), max); }
function clamp01(v) { return clamp(v, 0, 1); }

/* ---------------------------------------------------------------------
   1. All 12 Certificates — 3D Faceted Frosted-Glass & Butter-Yellow Art
      (Matches Image 1 reference: lit ivory, mid sky, cobalt shadow,
       specular white bevel, butter-yellow core, orbital arcs & shadows)
   --------------------------------------------------------------------- */
const CERTIFICATES = [
  {
    issuer: "Oracle", year: "Oct 2026", stat: "ID VERIFIED",
    title: "Agentic AI Certified Foundations",
    sub: "ID: 328407323AA126OFA",
    detail: "Oracle Cloud Infrastructure certification covering autonomous agent workflows, tool orchestration, and LLM grounding. Credential ID: 328407323AA126OFA.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#F0F7FF"/>
      <circle cx="150" cy="148" r="118" fill="url(#gHaloSun)"/>
      <circle cx="150" cy="176" r="102" fill="url(#gHaloSky)"/>
      <ellipse cx="150" cy="242" rx="68" ry="12" fill="#93C5FD" opacity="0.34"/>
      <ellipse cx="150" cy="154" rx="98" ry="34" stroke="url(#gOrbit)" stroke-width="1.5" stroke-dasharray="5 5" transform="rotate(-24 150 154)"/>
      <ellipse cx="150" cy="154" rx="88" ry="36" stroke="#1D4ED8" stroke-opacity="0.24" stroke-width="1.3" transform="rotate(30 150 154)"/>
      <g filter="url(#fElev)">
        <polygon points="150,76 206,126 150,152 94,126" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.4" stroke-linejoin="round"/>
        <polygon points="94,126 150,152 150,232 94,186" fill="url(#g3dLight)" stroke="#FFFFFF" stroke-width="1.3" stroke-linejoin="round"/>
        <polygon points="206,126 150,152 150,232 206,186" fill="url(#g3dDeep)" stroke="#DBEAFE" stroke-width="1.2" stroke-linejoin="round"/>
        <line x1="150" y1="76" x2="150" y2="232" stroke="#FFFFFF" stroke-width="1.8"/>
        <circle cx="150" cy="152" r="15" fill="url(#gSphereGold)" stroke="#1D4ED8" stroke-width="1.8"/>
      </g>
      <circle cx="232" cy="116" r="9" fill="url(#gSphereGold)" stroke="#1D4ED8" stroke-width="1.2"/>
      <circle cx="70" cy="186" r="7" fill="url(#gSphereBlue)"/>
    </svg>`
  },
  {
    issuer: "HackerRank", year: "Dec 2026", stat: "RANK #960 / 4,459",
    title: "Orchestrate AI Agent Challenge",
    sub: "Top 22% Worldwide",
    detail: "Placed Rank #960 out of 4,459 global participants in HackerRank's Orchestrate AI Agent Challenge, building reliable multi-step tool-calling agents.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#FFFDF2"/>
      <circle cx="150" cy="146" r="118" fill="url(#gHaloSky)"/>
      <ellipse cx="150" cy="242" rx="78" ry="13" fill="#93C5FD" opacity="0.34"/>
      <ellipse cx="150" cy="160" rx="108" ry="34" stroke="url(#gOrbit)" stroke-width="1.5" stroke-dasharray="5 5" transform="rotate(-14 150 160)"/>
      <!-- 3D Golden Beam piercing pyramid -->
      <path d="M18 192 L282 110" stroke="url(#g3dGold)" stroke-width="18" stroke-linecap="round" opacity="0.85" filter="url(#fGlowGold)"/>
      <g filter="url(#fElev)">
        <polygon points="150,58 76,216 150,232" fill="url(#g3dLight)" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
        <polygon points="150,58 224,216 150,232" fill="url(#g3dDeep)" stroke="#DBEAFE" stroke-width="1.3" stroke-linejoin="round"/>
        <line x1="150" y1="58" x2="150" y2="232" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="150" cy="152" r="11" fill="url(#gSphereGold)" stroke="#1D4ED8" stroke-width="1.8"/>
      </g>
    </svg>`
  },
  {
    issuer: "NPTEL Elite", year: "2026", stat: "79% ELITE",
    title: "Joy of Computing (Python)",
    sub: "IIT Madras · Algorithmic Problem Solving",
    detail: "Earned NPTEL Elite certification from IIT Madras with a 79% consolidated score in computational thinking, algorithmic problem solving, and Python.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#EFF6FF"/>
      <circle cx="150" cy="152" r="118" fill="url(#gHaloSun)"/>
      <ellipse cx="150" cy="246" rx="64" ry="12" fill="#93C5FD" opacity="0.34"/>
      <g filter="url(#fElev)">
        <!-- Back blue helix strand -->
        <path d="M96 66 C206 96, 94 166, 204 198 C228 206, 220 232, 160 238" stroke="url(#g3dDeep)" stroke-width="26" stroke-linecap="round"/>
        <path d="M96 66 C206 96, 94 166, 204 198" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="6" stroke-linecap="round"/>
        <!-- Front golden helix strand -->
        <path d="M204 66 C94 96, 206 166, 96 198 C72 206, 80 232, 140 238" stroke="url(#g3dGold)" stroke-width="24" stroke-linecap="round"/>
        <path d="M204 66 C94 96, 206 166, 96 198" stroke="#FFFFFF" stroke-opacity="0.58" stroke-width="5" stroke-linecap="round"/>
        <!-- Center faceted diamond clasp -->
        <polygon points="150,126 172,150 150,174 128,150" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="150" cy="150" r="8" fill="url(#gSphereBlue)"/>
      </g>
    </svg>`
  },
  {
    issuer: "NPTEL Elite", year: "2026", stat: "81% ELITE",
    title: "Management Info System",
    sub: "IIT Kharagpur · Systems & Strategy",
    detail: "Awarded NPTEL Elite certification by IIT Kharagpur with an 81% score covering enterprise information architecture and decision-support systems.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#FFFBEB"/>
      <circle cx="150" cy="158" r="118" fill="url(#gHaloSky)"/>
      <ellipse cx="150" cy="248" rx="82" ry="13" fill="#93C5FD" opacity="0.34"/>
      <!-- 3D Stacked Isometric Frosted Glass Plates -->
      <g filter="url(#fElevSm)">
        <polygon points="150,178 232,208 150,238 68,208" fill="url(#g3dMid)" stroke="#FFFFFF" stroke-width="1.3"/>
        <polygon points="68,208 150,238 150,248 68,218" fill="url(#g3dDeep)"/>
        <polygon points="232,208 150,238 150,248 232,218" fill="#1E40AF" opacity="0.85"/>
      </g>
      <g filter="url(#fElevSm)">
        <polygon points="150,142 224,168 150,196 76,168" fill="url(#g3dGoldLight)" stroke="#FFFFFF" stroke-width="1.3"/>
        <polygon points="76,168 150,196 150,206 76,178" fill="url(#g3dGold)"/>
        <polygon points="224,168 150,196 150,206 224,178" fill="url(#g3dGoldDeep)"/>
      </g>
      <g filter="url(#fElevSm)">
        <polygon points="150,104 218,128 150,154 82,128" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.4"/>
        <polygon points="82,128 150,154 150,162 82,136" fill="url(#g3dMid)"/>
        <polygon points="218,128 150,154 150,162 218,136" fill="url(#g3dDeep)"/>
      </g>
      <g filter="url(#fElevSm)">
        <polygon points="150,66 208,88 150,110 92,88" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="150" cy="88" r="10" fill="url(#gSphereGold)" stroke="#1D4ED8" stroke-width="1.5"/>
      </g>
    </svg>`
  },
  {
    issuer: "NPTEL Elite", year: "2026", stat: "80% ELITE",
    title: "Soft Skills & Personality",
    sub: "IIT Kanpur · Communication & Leadership",
    detail: "Awarded NPTEL Elite certification by IIT Kanpur with an 80% score in executive communication, storytelling, and team leadership.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#F0F7FF"/>
      <circle cx="150" cy="144" r="118" fill="url(#gHaloSun)"/>
      <!-- Draped 3D wave ribbon -->
      <path d="M18 228 Q94 148 180 202 T286 184 L286 276 L18 276 Z" fill="url(#g3dMid)" opacity="0.65"/>
      <path d="M18 242 Q96 168 186 218 T286 202 L286 276 L18 276 Z" fill="url(#g3dDeep)" opacity="0.82"/>
      <!-- Rising 3D shaded golden spheres -->
      <g filter="url(#fElev)">
        <circle cx="94" cy="196" r="22" fill="url(#gSphereGold)" stroke="#FFFFFF" stroke-width="1.4"/>
        <circle cx="150" cy="154" r="32" fill="url(#gSphereGold)" stroke="#FFFFFF" stroke-width="1.6"/>
        <circle cx="212" cy="112" r="20" fill="url(#gSphereBlue)" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="242" cy="82" r="11" fill="url(#gSphereGold)"/>
      </g>
    </svg>`
  },
  {
    issuer: "Cisco NetAcad", year: "2026", stat: "4 COURSES",
    title: "AI, Data & Python Track",
    sub: "Applied Data & AI Foundations",
    detail: "Completed 4 verified Cisco Networking Academy credentials spanning Artificial Intelligence fundamentals, Data Science workflows, and Python programming.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#FFFDF2"/>
      <circle cx="150" cy="156" r="116" fill="url(#gHaloSky)"/>
      <ellipse cx="150" cy="158" rx="108" ry="42" stroke="url(#gOrbit)" stroke-width="1.4" stroke-dasharray="5 5" transform="rotate(-18 150 158)"/>
      <line x1="88" y1="114" x2="212" y2="96" stroke="#93C5FD" stroke-width="2.4"/>
      <line x1="88" y1="114" x2="152" y2="162" stroke="#1D4ED8" stroke-width="2.4"/>
      <line x1="212" y1="96" x2="152" y2="162" stroke="#EAB308" stroke-width="2.4"/>
      <line x1="152" y1="162" x2="96" y2="220" stroke="#1D4ED8" stroke-width="2.4"/>
      <line x1="152" y1="162" x2="224" y2="208" stroke="#93C5FD" stroke-width="2.4"/>
      <!-- 3D Faceted Diamond & Shaded Nodes -->
      <g filter="url(#fElev)">
        <polygon points="152,126 184,162 152,198 120,162" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.6"/>
        <polygon points="152,126 184,162 152,198" fill="url(#g3dDeep)" opacity="0.88"/>
        <circle cx="152" cy="162" r="11" fill="url(#gSphereGold)" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="88" cy="114" r="15" fill="url(#gSphereBlue)" stroke="#FFFFFF" stroke-width="1.4"/>
        <circle cx="212" cy="96" r="18" fill="url(#gSphereGold)" stroke="#FFFFFF" stroke-width="1.5"/>
        <circle cx="96" cy="220" r="13" fill="url(#gSphereGold)" stroke="#FFFFFF" stroke-width="1.3"/>
        <circle cx="224" cy="208" r="16" fill="url(#gSphereBlue)" stroke="#FFFFFF" stroke-width="1.4"/>
      </g>
    </svg>`
  },
  {
    issuer: "Cisco NetAcad", year: "2026", stat: "3 COURSES",
    title: "Networking & Cybersec",
    sub: "Security & Infrastructure",
    detail: "Completed 3 verified Cisco Networking Academy certifications covering network protocols, infrastructure security, and cyber defense essentials.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#EFF6FF"/>
      <circle cx="150" cy="156" r="116" fill="url(#gHaloSun)"/>
      <ellipse cx="150" cy="246" rx="70" ry="12" fill="#93C5FD" opacity="0.34"/>
      <circle cx="150" cy="156" r="98" stroke="url(#g3dGold)" stroke-width="8" opacity="0.85" filter="url(#fGlowGold)"/>
      <circle cx="150" cy="156" r="80" stroke="#1D4ED8" stroke-opacity="0.34" stroke-width="1.4" stroke-dasharray="5 5"/>
      <!-- 3D Beveled Hexagonal Glass Shield -->
      <g filter="url(#fElev)">
        <polygon points="150,76 218,116 218,196 150,236 82,196 82,116" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="150,76 218,116 150,156 82,116" fill="#FFFFFF" opacity="0.58"/>
        <polygon points="150,156 218,116 218,196 150,236" fill="url(#g3dDeep)" opacity="0.9"/>
        <polygon points="150,156 82,116 82,196 150,236" fill="url(#g3dLight)" opacity="0.85"/>
        <circle cx="150" cy="156" r="18" fill="url(#gSphereGold)" stroke="#FFFFFF" stroke-width="2"/>
      </g>
    </svg>`
  },
  {
    issuer: "Internship", year: "2026", stat: "3 MONTHS",
    title: "Graphic Designer · Social Brahmand",
    sub: "Brand & Visual Campaigns",
    detail: "3-month creative design internship delivering high-engagement social campaigns, brand systems, and visual storytelling assets.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#FFFBEB"/>
      <circle cx="150" cy="154" r="118" fill="url(#gHaloSky)"/>
      <ellipse cx="150" cy="248" rx="82" ry="12" fill="#93C5FD" opacity="0.34"/>
      <g filter="url(#fElev)">
        <rect x="60" y="82" width="84" height="124" rx="22" fill="url(#g3dMid)" stroke="#FFFFFF" stroke-width="1.5" transform="rotate(-14 102 144)"/>
        <rect x="142" y="72" width="96" height="136" rx="22" fill="url(#g3dGold)" stroke="#FFFFFF" stroke-width="1.5" transform="rotate(10 190 140)"/>
        <rect x="102" y="122" width="96" height="98" rx="24" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="2" transform="rotate(-4 150 171)"/>
        <circle cx="150" cy="171" r="24" fill="url(#gSphereBlue)" stroke="#FFFFFF" stroke-width="1.6"/>
      </g>
    </svg>`
  },
  {
    issuer: "Tata Group", year: "Nov 2026", stat: "ROUND 2",
    title: "Tata Imagination Challenge",
    sub: "Qualified National Innovator",
    detail: "Qualified for Round 2 of the prestigious national-level ideation and innovation challenge organized by the Tata Group.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#F0F7FF"/>
      <circle cx="150" cy="156" r="116" fill="url(#gHaloSun)"/>
      <ellipse cx="150" cy="246" rx="68" ry="12" fill="#93C5FD" opacity="0.32"/>
      <g filter="url(#fElev)">
        <circle cx="150" cy="156" r="90" stroke="url(#g3dMid)" stroke-width="10"/>
        <circle cx="150" cy="156" r="64" stroke="url(#g3dGold)" stroke-width="12"/>
        <circle cx="150" cy="156" r="40" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.6"/>
        <polygon points="150,120 160,146 186,156 160,166 150,192 140,166 114,156 140,146" fill="url(#g3dDeep)" stroke="#FFFFFF" stroke-width="1.2"/>
        <circle cx="150" cy="156" r="7" fill="url(#gSphereGold)"/>
      </g>
    </svg>`
  },
  {
    issuer: "Internship", year: "2025–26", stat: "OUTSTANDING",
    title: "Relief Mission Foundation",
    sub: "Impact & Design Contribution",
    detail: "Completed internship with Relief Mission Foundation, earning Outstanding Remarks for community impact campaigns and creative execution.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#FFFDF0"/>
      <circle cx="150" cy="144" r="118" fill="url(#gHaloSun)"/>
      <g filter="url(#fElev)">
        <path d="M22 198 Q90 148 150 198 T278 198 L278 276 L22 276 Z" fill="url(#g3dLight)" opacity="0.9"/>
        <path d="M22 222 Q90 176 150 222 T278 222 L278 276 L22 276 Z" fill="url(#g3dMid)" opacity="0.88"/>
        <circle cx="150" cy="134" r="34" fill="url(#gSphereGold)" stroke="#FFFFFF" stroke-width="2"/>
      </g>
      <ellipse cx="150" cy="134" rx="58" ry="18" stroke="#1D4ED8" stroke-opacity="0.28" stroke-width="1.4" stroke-dasharray="5 5" transform="rotate(-14 150 134)"/>
    </svg>`
  },
  {
    issuer: "Unstop", year: "Nov 2026", stat: "SOLO AI",
    title: "Catalyst Solo AI Hackathon",
    sub: "Rapid End-to-End Prototype",
    detail: "Competed solo in the Catalyst Solo AI Hackathon (Makers Need More) on Unstop, shipping a complete end-to-end AI prototype under rapid sprint constraints.",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#EFF6FF"/>
      <circle cx="150" cy="156" r="116" fill="url(#gHaloSun)"/>
      <ellipse cx="150" cy="248" rx="68" ry="12" fill="#93C5FD" opacity="0.34"/>
      <!-- 3D Faceted Glass Monolith Split by Golden Spark -->
      <g filter="url(#fElev)">
        <polygon points="150,54 198,80 198,236 150,214" fill="url(#g3dDeep)" stroke="#DBEAFE" stroke-width="1.2"/>
        <polygon points="150,54 102,80 102,236 150,214" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.4"/>
        <path d="M58 168 L138 134 L126 160 L242 132 L156 188 L170 158 Z" fill="url(#g3dGold)" stroke="#FFFFFF" stroke-width="1.6" stroke-linejoin="round" filter="url(#fGlowGold)"/>
        <circle cx="150" cy="156" r="12" fill="url(#gSphereBlue)" stroke="#FFFFFF" stroke-width="1.6"/>
      </g>
    </svg>`
  },
  {
    issuer: "Unstop", year: "2026", stat: "NATIONAL",
    title: "Innov-a-thon 2.0 & Spectrans",
    sub: "NIT Rourkela · NFSU",
    detail: "Represented Easwari Engineering College at national-level hackathons Innov-a-thon 2.0 (NIT Rourkela) and Spectrans (NFSU).",
    art: `<svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="300" height="400" fill="#FFFBEB"/>
      <circle cx="150" cy="156" r="116" fill="url(#gHaloSky)"/>
      <ellipse cx="150" cy="246" rx="84" ry="13" fill="#93C5FD" opacity="0.34"/>
      <g filter="url(#fElev)">
        <!-- Cobalt 3D Monolith -->
        <polygon points="116,74 156,96 156,222 116,204" fill="url(#g3dDeep)" stroke="#DBEAFE" stroke-width="1.2"/>
        <polygon points="116,74 76,96 76,222 116,204" fill="url(#g3dMid)" stroke="#FFFFFF" stroke-width="1.2"/>
        <polygon points="116,74 156,96 116,118 76,96" fill="url(#g3dTop)" stroke="#FFFFFF" stroke-width="1.3"/>
        <!-- Yellow 3D Monolith -->
        <polygon points="190,94 230,116 230,226 190,208" fill="url(#g3dGoldDeep)" stroke="#FFFFFF" stroke-width="1.2"/>
        <polygon points="190,94 150,116 150,226 190,208" fill="url(#g3dGoldLight)" stroke="#FFFFFF" stroke-width="1.3"/>
        <polygon points="190,94 230,116 190,138 150,116" fill="#FFFFFF" stroke="#FEF08A" stroke-width="1.3"/>
        <circle cx="153" cy="160" r="16" fill="url(#gSphereBlue)" stroke="#FFFFFF" stroke-width="2"/>
      </g>
    </svg>`
  }
];

/* ---------------------------------------------------------------------
   2. Preloader + Count-Up Metrics
   --------------------------------------------------------------------- */
const preloader = document.getElementById("preloader");
const preloaderFill = document.getElementById("preloaderFill");
const preloaderPct = document.getElementById("preloaderPct");

function startCounters() {
  document.querySelectorAll(".count-num").forEach((el) => {
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    if (prefersReducedMotion.matches) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    const duration = 1250;
    const start = performance.now();
    const tick = (now) => {
      const p = clamp01((now - start) / duration);
      el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(decimals);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function finishPreloader() {
  document.body.classList.add("is-ready");
  if (preloader) preloader.classList.add("is-done");
  startCounters();
}

if (preloader && !prefersReducedMotion.matches) {
  let pct = 0;
  const step = () => {
    pct = Math.min(100, pct + Math.max(4, Math.round((100 - pct) * 0.24)));
    if (preloaderFill) preloaderFill.style.width = `${pct}%`;
    if (preloaderPct) preloaderPct.textContent = `${String(pct).padStart(2, "0")}%`;
    if (pct < 100) setTimeout(step, 32);
    else setTimeout(finishPreloader, 140);
  };
  step();
} else {
  finishPreloader();
}

/* ---------------------------------------------------------------------
   3. Typewriter Role Rotator
   --------------------------------------------------------------------- */
const roles = ["AI Agents", "RAG Systems", "Animated Stories", "Clean UI/UX"];
const rotatorEl = document.getElementById("roleRotator");
let roleIdx = 0, charIdx = roles[0].length, deleting = true;

function typeLoop() {
  if (!rotatorEl || prefersReducedMotion.matches) return;
  const current = roles[roleIdx];
  if (!deleting) {
    charIdx++;
    rotatorEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) { deleting = true; return setTimeout(typeLoop, 1650); }
    return setTimeout(typeLoop, 72);
  }
  charIdx--;
  rotatorEl.textContent = current.slice(0, charIdx);
  if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; return setTimeout(typeLoop, 260); }
  return setTimeout(typeLoop, 42);
}
setTimeout(typeLoop, 1600);

/* ---------------------------------------------------------------------
   4. Cursor Aura, Magnetic Buttons, Copy Email & Mobile Menu
   --------------------------------------------------------------------- */
const cursorAura = document.getElementById("cursorAura");
let pointerX = window.innerWidth / 2, pointerY = window.innerHeight / 2;
let auraX = pointerX, auraY = pointerY;

if (cursorAura && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    cursorAura.classList.add("active");
  }, { passive: true });
  document.addEventListener("pointerleave", () => cursorAura.classList.remove("active"));
}

document.querySelectorAll(".magnetic").forEach((el) => {
  const strength = parseFloat(el.dataset.strength || "0.15");
  el.addEventListener("pointermove", (e) => {
    if (prefersReducedMotion.matches) return;
    const r = el.getBoundingClientRect();
    el.style.transform = `translate3d(${((e.clientX - r.left - r.width / 2) * strength).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * strength).toFixed(1)}px, 0)`;
  });
  el.addEventListener("pointerleave", () => { el.style.transform = ""; });
});

const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyEmailBtn.dataset.email);
      copyEmailBtn.textContent = "Copied! ✓";
      copyEmailBtn.classList.add("copied");
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy";
        copyEmailBtn.classList.remove("copied");
      }, 1800);
    } catch {
      copyEmailBtn.textContent = "Email ready";
    }
  });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------------------------------------------------------------------
   5. Build 12 3D Poster Cards, Archive Grid & Endless Loop Strip
   --------------------------------------------------------------------- */
const certFloatLayer = document.getElementById("certFloatLayer");
const certLoopTrack = document.getElementById("certLoopTrack");
const archiveGrid = document.getElementById("archiveGrid");
const certCards = [];

function createPosterInner(c, idx, compact = false) {
  return `
    <div class="cert-poster-art">${c.art}</div>
    <div class="cert-poster-top">
      <span class="${idx % 2 === 0 ? "pill-yellow" : "pill-blue"}">${c.issuer}</span>
      <span class="pill-glass mono">${c.year}</span>
    </div>
    <div class="cert-poster-bottom">
      <span class="cert-stat-badge">${c.stat}</span>
      <h3>${c.title}</h3>
      ${compact ? "" : `<p>${c.sub}</p>`}
    </div>
  `;
}

CERTIFICATES.forEach((c, idx) => {
  if (certFloatLayer) {
    const el = document.createElement("article");
    el.className = "cert-poster";
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `Inspect ${c.title} (${c.issuer})`);
    el.innerHTML = createPosterInner(c, idx, false);
    el.addEventListener("click", () => openCertModal(idx));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCertModal(idx); }
    });
    certFloatLayer.appendChild(el);
    certCards.push(el);
  }
  if (archiveGrid) {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "archive-item";
    item.setAttribute("aria-label", `View details for ${c.title}`);
    item.innerHTML = createPosterInner(c, idx, true);
    item.addEventListener("click", () => { archiveModal.hidden = true; openCertModal(idx); });
    archiveGrid.appendChild(item);
  }
});

// Seamless dual-copy endless looping credentials band
if (certLoopTrack) {
  for (let pass = 0; pass < 2; pass++) {
    CERTIFICATES.forEach((c, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "loop-card";
      card.setAttribute("aria-label", `Inspect ${c.title}`);
      card.innerHTML = createPosterInner(c, idx, true);
      card.addEventListener("click", () => openCertModal(idx));
      certLoopTrack.appendChild(card);
    });
  }
}

/* Lightbox & Archive Modals */
const certModal = document.getElementById("certModal");
const certModalMedia = document.getElementById("certModalMedia");
const certModalIssuer = document.getElementById("certModalIssuer");
const certModalYear = document.getElementById("certModalYear");
const certModalStat = document.getElementById("certModalStat");
const certModalTitle = document.getElementById("certModalTitle");
const certModalDetail = document.getElementById("certModalDetail");
const certModalIndex = document.getElementById("certModalIndex");
const certModalClose = document.getElementById("certModalClose");
const certPrevBtn = document.getElementById("certPrevBtn");
const certNextBtn = document.getElementById("certNextBtn");
const archiveModal = document.getElementById("archiveModal");
const certViewAllBtn = document.getElementById("certViewAllBtn");
const archiveClose = document.getElementById("archiveClose");

let currentCertIdx = 0;
function openCertModal(idx) {
  const c = CERTIFICATES[idx];
  if (!c || !certModal) return;
  currentCertIdx = idx;
  certModalMedia.innerHTML = c.art;
  certModalIssuer.textContent = c.issuer;
  certModalIssuer.className = idx % 2 === 0 ? "pill-yellow" : "pill-blue";
  certModalYear.textContent = c.year;
  certModalStat.textContent = c.stat;
  certModalTitle.textContent = c.title;
  certModalDetail.textContent = c.detail;
  certModalIndex.textContent = `${String(idx + 1).padStart(2, "0")} / ${CERTIFICATES.length}`;
  certModal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCertModal() {
  if (!certModal) return;
  certModal.hidden = true;
  if (!archiveModal || archiveModal.hidden) document.body.style.overflow = "";
}
certModalClose?.addEventListener("click", closeCertModal);
certModal?.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeCertModal));
certPrevBtn?.addEventListener("click", () => openCertModal((currentCertIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length));
certNextBtn?.addEventListener("click", () => openCertModal((currentCertIdx + 1) % CERTIFICATES.length));

certViewAllBtn?.addEventListener("click", () => { archiveModal.hidden = false; document.body.style.overflow = "hidden"; });
archiveClose?.addEventListener("click", () => { archiveModal.hidden = true; document.body.style.overflow = ""; });
archiveModal?.querySelectorAll("[data-close-archive]").forEach((el) => el.addEventListener("click", () => { archiveModal.hidden = true; document.body.style.overflow = ""; }));

window.addEventListener("keydown", (e) => {
  if (certModal && !certModal.hidden) {
    if (e.key === "Escape") closeCertModal();
    if (e.key === "ArrowLeft") openCertModal((currentCertIdx - 1 + CERTIFICATES.length) % CERTIFICATES.length);
    if (e.key === "ArrowRight") openCertModal((currentCertIdx + 1) % CERTIFICATES.length);
  } else if (archiveModal && !archiveModal.hidden && e.key === "Escape") {
    archiveModal.hidden = true;
    document.body.style.overflow = "";
  }
});

/* ---------------------------------------------------------------------
   6. Reveal Observer + Active Navbar + Scroll Background Themes
   --------------------------------------------------------------------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      entry.target.querySelectorAll(".highlighter").forEach((h) => h.classList.add("drawn"));
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);
document.querySelectorAll(".reveal-up, .chapter-kicker, .pillar-card, .section-heading, .connect-title").forEach((el) => {
  revealObserver.observe(el);
});

const themedSections = Array.from(document.querySelectorAll("section[data-theme]"));
const navAnchors = Array.from(document.querySelectorAll(".nav-links a[data-nav]"));
const themeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const theme = entry.target.dataset.theme;
      if (theme) {
        document.body.classList.remove("theme-sun", "theme-ivory", "theme-sky", "theme-butter", "theme-sunsky");
        document.body.classList.add(`theme-${theme}`);
      }
      navAnchors.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === entry.target.id));
    });
  },
  { threshold: 0.24, rootMargin: "-15% 0px -35% 0px" }
);
themedSections.forEach((s) => themeObserver.observe(s));

/* ---------------------------------------------------------------------
   7. Project Filter Tabs & AI Wristband 3D Flip Flashcard
   --------------------------------------------------------------------- */
const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
const workCards = Array.from(document.querySelectorAll(".work-card"));
const hscrollTrack = document.getElementById("hscrollTrack");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    workCards.forEach((card) => card.classList.toggle("is-hidden", filter !== "all" && card.dataset.category !== filter));
    updateWorkMetrics(true);
  });
});

const wristbandCard = document.getElementById("wristbandCard");
if (wristbandCard) {
  wristbandCard.addEventListener("click", () => wristbandCard.classList.toggle("flipped"));
  wristbandCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); wristbandCard.classList.toggle("flipped"); }
  });
}

/* ---------------------------------------------------------------------
   8. Master Smooth Scroll & Infinite Marquee Velocity Engine
   --------------------------------------------------------------------- */
const scrollProgress = document.getElementById("scrollProgress");
const navbar = document.getElementById("navbar");
const blobs = Array.from(document.querySelectorAll(".wash-blob"));
const sculptureFrame = document.getElementById("sculptureFrame");
const connectArt = document.getElementById("connectArt");
const orbitChips = Array.from(document.querySelectorAll(".orbit-chip"));

const marqueeTracks = Array.from(document.querySelectorAll("[data-marquee]")).map((el) => ({
  el,
  dir: el.dataset.marquee === "right" ? 1 : -1,
  speed: parseFloat(el.dataset.speed || "0.5"),
  offset: el.dataset.marquee === "right" ? -500 : 0
}));

const manifestoSection = document.getElementById("craft");
const manifestoWords = Array.from(document.querySelectorAll(".mw"));

const hscrollSection = document.getElementById("work");
const hscrollFill = document.getElementById("hscrollFill");
const hscrollCount = document.getElementById("hscrollCount");

const honorsSection = document.getElementById("awards");
const honorCards = Array.from(document.querySelectorAll(".honor-card"));
const crestRing = document.getElementById("crestRing");
const crestStar = document.getElementById("crestStar");
const crestLaurelL = document.getElementById("crestLaurelL");
const crestLaurelR = document.getElementById("crestLaurelR");
const honorsActiveLabel = document.getElementById("honorsActiveLabel");
const honorsHudNum = document.getElementById("honorsHudNum");
const honorsHudFill = document.getElementById("honorsHudFill");

const certSection = document.getElementById("certificates");
const certCenter = document.getElementById("certCenter");
const certWords = Array.from(document.querySelectorAll(".cw"));
const certCounter = document.getElementById("certCounter");
const certProgressFill = document.getElementById("certProgressFill");

const yLanes = [
  { y0: -2, y1: -11 }, { y0: 4, y1: 15 }, { y0: 6, y1: 16 },
  { y0: -4, y1: -14 }, { y0: -5, y1: -12 }, { y0: 3, y1: 11 }
];

let targetScrollY = window.scrollY;
let smoothScrollY = window.scrollY;
let maxSlideX = 0;

function updateWorkMetrics(resetScroll = false) {
  if (!hscrollTrack || window.innerWidth <= 900) { maxSlideX = 0; return; }
  maxSlideX = Math.max(0, hscrollTrack.scrollWidth - window.innerWidth + 80);
  if (resetScroll) hscrollTrack.style.transform = "translate3d(0, 0, 0)";
}
window.addEventListener("resize", () => updateWorkMetrics(false));
updateWorkMetrics(false);

function sectionProgress(el) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  return clamp01(-r.top / Math.max(r.height - window.innerHeight, 1));
}

function renderFrame() {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  const isDesktop = vw > 900 && !prefersReducedMotion.matches;

  smoothScrollY = lerp(smoothScrollY, targetScrollY, prefersReducedMotion.matches ? 1 : 0.11);
  const absVel = Math.min(Math.abs(targetScrollY - smoothScrollY), 90);

  if (cursorAura) {
    auraX = lerp(auraX, pointerX, 0.14);
    auraY = lerp(auraY, pointerY, 0.14);
    cursorAura.style.left = `${auraX.toFixed(1)}px`;
    cursorAura.style.top = `${auraY.toFixed(1)}px`;
  }

  const docMax = Math.max(document.documentElement.scrollHeight - vh, 1);
  if (scrollProgress) scrollProgress.style.width = `${(clamp01(smoothScrollY / docMax) * 100).toFixed(2)}%`;
  if (navbar) navbar.classList.toggle("scrolled", smoothScrollY > 36);

  blobs.forEach((b) => {
    b.style.transform = `translate3d(0, ${(smoothScrollY * parseFloat(b.dataset.parallax || "0.1")).toFixed(1)}px, 0)`;
  });

  // Infinite seamless marquees (cruise smoothly + accelerate gently with scroll velocity)
  if (!prefersReducedMotion.matches) {
    marqueeTracks.forEach((m) => {
      const half = m.el.scrollWidth / 2 || 1000;
      m.offset += m.dir * (m.speed + absVel * 0.045);
      if (m.dir < 0 && m.offset <= -half) m.offset += half;
      if (m.dir > 0 && m.offset >= 0) m.offset -= half;
      m.el.style.transform = `translate3d(${m.offset.toFixed(1)}px, 0, 0)`;
    });
  }

  // Hero parallax 3D sculpture + orbital chips
  if (isDesktop && smoothScrollY < vh * 1.4) {
    const hp = clamp01(smoothScrollY / vh);
    const mx = (pointerX / vw - 0.5) * 2;
    const my = (pointerY / vh - 0.5) * 2;
    if (sculptureFrame) {
      sculptureFrame.style.transform = `translate3d(${(mx * 10).toFixed(1)}px, ${(hp * 70 + my * 10).toFixed(1)}px, 0) rotateY(${(mx * 10 + hp * 16).toFixed(2)}deg) rotateX(${(-my * 7).toFixed(2)}deg) scale(${(1 - hp * 0.08).toFixed(3)})`;
    }
    orbitChips.forEach((chip) => {
      const depth = parseFloat(chip.dataset.depth || "20");
      chip.style.transform = `translate3d(${(mx * depth * 0.35).toFixed(1)}px, ${(hp * depth * 2.1 + my * depth * 0.25).toFixed(1)}px, 0)`;
    });
  }

  // Contact 3D beacon subtle mouse tilt
  if (isDesktop && connectArt) {
    const cr = connectArt.getBoundingClientRect();
    if (cr.top < vh && cr.bottom > 0) {
      const mx = (pointerX / vw - 0.5) * 2;
      const my = (pointerY / vh - 0.5) * 2;
      connectArt.querySelector(".connect-svg").style.transform = `rotateY(${(mx * 8).toFixed(2)}deg) rotateX(${(-my * 6).toFixed(2)}deg)`;
    }
  }

  // Manifesto word-by-word illumination
  if (manifestoSection && manifestoWords.length) {
    const r = manifestoSection.getBoundingClientRect();
    const mp = clamp01((vh * 0.85 - r.top) / (vh * 0.92));
    manifestoWords.forEach((w, idx) => {
      const start = (idx / manifestoWords.length) * 0.78;
      const wp = clamp01((mp - start) / 0.16);
      w.style.opacity = lerp(0.16, 1, wp).toFixed(3);
      w.style.transform = `translateY(${lerp(8, 0, wp).toFixed(1)}px)`;
      w.classList.toggle("lit", wp > 0.65);
    });
  }

  // Pinned Horizontal Scroll Gallery (#work)
  if (hscrollSection && hscrollTrack && isDesktop) {
    const wp = sectionProgress(hscrollSection);
    hscrollTrack.style.transform = `translate3d(${(-wp * maxSlideX).toFixed(1)}px, 0, 0)`;
    if (hscrollFill) hscrollFill.style.width = `${(wp * 100).toFixed(1)}%`;
    const vis = workCards.filter((c) => !c.classList.contains("is-hidden")).length || 1;
    if (hscrollCount) hscrollCount.textContent = `${String(Math.min(vis, Math.floor(wp * vis) + 1)).padStart(2, "0")} / ${String(vis).padStart(2, "0")}`;
  }

  // Honors Sticky Crest Rotation & Cascade Focus (#awards)
  if (honorsSection && honorCards.length) {
    const hr = honorsSection.getBoundingClientRect();
    const hp = clamp01((vh * 0.45 - hr.top) / Math.max(hr.height - vh * 0.35, 1));
    if (crestRing) crestRing.style.transform = `rotate(${(hp * 150).toFixed(2)}deg)`;
    if (crestStar) crestStar.style.transform = `rotate(${(Math.sin(hp * Math.PI * 2) * 10).toFixed(2)}deg) scale(${(0.95 + Math.sin(hp * Math.PI) * 0.08).toFixed(3)})`;
    if (crestLaurelL) crestLaurelL.style.transform = `rotate(${lerp(-8, 6, hp).toFixed(2)}deg)`;
    if (crestLaurelR) crestLaurelR.style.transform = `rotate(${lerp(8, -6, hp).toFixed(2)}deg)`;

    let bestIdx = 0, bestDist = Infinity;
    honorCards.forEach((card, idx) => {
      const cr = card.getBoundingClientRect();
      const d = Math.abs(cr.top + cr.height / 2 - vh * 0.5);
      if (d < bestDist) { bestDist = d; bestIdx = idx; }
    });
    honorCards.forEach((card, idx) => card.classList.toggle("is-active", idx === bestIdx));
    const numStr = `${String(bestIdx + 1).padStart(2, "0")} / 04`;
    if (honorsHudNum) honorsHudNum.textContent = numStr;
    if (honorsActiveLabel) honorsActiveLabel.textContent = `${numStr} · ${honorCards[bestIdx].dataset.short}`;
    if (honorsHudFill) honorsHudFill.style.width = `${(((bestIdx + 1) / honorCards.length) * 100).toFixed(1)}%`;
  }

  // Sunlit Depth-of-Field 3D Certificates Tunnel (#certificates)
  if (certSection && certCards.length) {
    if (!isDesktop) {
      certWords.forEach((w) => (w.style.opacity = "1"));
      if (certCounter) certCounter.textContent = `${certCards.length} / ${certCards.length}`;
      if (certProgressFill) certProgressFill.style.width = "100%";
    } else {
      const cp = sectionProgress(certSection);
      const enter = clamp01(cp / 0.08);
      if (certCenter) certCenter.style.transform = `translate3d(0, ${lerp(24, 0, 1 - Math.pow(1 - enter, 3)).toFixed(1)}px, 0)`;

      const wc = certWords.length;
      certWords.forEach((w, idx) => {
        const st = (idx / Math.max(wc, 1)) * 0.74;
        w.style.opacity = lerp(0.14, 1, clamp01((cp - st) / 0.14)).toFixed(3);
      });

      const N = certCards.length, winLen = 0.27, lead = 0.03;
      const step = (1 - winLen - 0.02 - lead) / Math.max(N - 1, 1);
      let shown = 0;

      certCards.forEach((card, i) => {
        const start = lead + i * step;
        const t = (cp - start) / winLen;
        if (t <= 0 || t >= 1) {
          card.style.opacity = "0";
          card.style.pointerEvents = "none";
          card.style.transform = "translate3d(-50%, -50%, 0) scale(0.32)";
          card.style.filter = "blur(12px)";
          card.style.zIndex = "1";
          if (t >= 1) shown++;
          return;
        }
        if (t >= 0.22) shown++;

        const side = i % 2 === 0 ? -1 : 1;
        const lane = yLanes[i % yLanes.length];
        let xVw = t < 0.34 ? side * lerp(4, 21, t / 0.34)
                : t < 0.78 ? side * lerp(21, 37.5, (t - 0.34) / 0.44)
                : side * lerp(37.5, 56, (t - 0.78) / 0.22);
        const yVh = lerp(lane.y0, lane.y1, Math.pow(t, 1.1));
        const scale = 0.38 + 0.74 * Math.pow(t, 1.05);
        const rotZ = side * lerp(-3.5, 2.8, t);
        const rotY = side * lerp(-14, 5, t);

        let blur = t < 0.28 ? lerp(12, 3.8, t / 0.28)
                 : t < 0.42 ? lerp(3.8, 0, (t - 0.28) / 0.14)
                 : t > 0.82 ? lerp(0, 4.2, (t - 0.82) / 0.18) : 0;

        let op = t < 0.16 ? lerp(0, 0.42, t / 0.16)
               : t < 0.36 ? lerp(0.42, 1, (t - 0.16) / 0.20)
               : t > 0.80 ? lerp(1, 0, (t - 0.80) / 0.20) : 1;

        card.style.opacity = op.toFixed(3);
        card.style.filter = blur > 0.08 ? `blur(${blur.toFixed(2)}px)` : "none";
        card.style.zIndex = String(t < 0.34 ? 2 : 12 + i);
        card.style.pointerEvents = op > 0.45 && t > 0.28 && t < 0.9 ? "auto" : "none";
        card.style.transform = `translate3d(calc(-50% + ${xVw.toFixed(2)}vw), calc(-50% + ${yVh.toFixed(2)}vh), 0) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
      });

      if (certCounter) certCounter.textContent = `${String(Math.min(shown, N)).padStart(2, "0")} / ${N}`;
      if (certProgressFill) certProgressFill.style.width = `${(cp * 100).toFixed(2)}%`;
    }
  }

  requestAnimationFrame(renderFrame);
}

window.addEventListener("scroll", () => { targetScrollY = window.scrollY; }, { passive: true });
requestAnimationFrame(renderFrame);
