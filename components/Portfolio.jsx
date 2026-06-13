import AnimateIn from "./AnimateIn";

/* ─────────────────────────────────────────────────────────
   SVG Preview Components
   ───────────────────────────────────────────────────────── */

function FitLifePreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 560 260" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="fl-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0a0420" />
          <stop offset="100%" stopColor="#1c0850" />
        </linearGradient>
        <linearGradient id="fl-p2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4c1d95" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <rect width="560" height="260" fill="url(#fl-bg)" />
      {/* Glow blobs */}
      <circle cx="450" cy="130" r="200" fill="#6d28d9" opacity="0.06" />
      <circle cx="110" cy="30" r="110" fill="#a78bfa" opacity="0.05" />

      {/* ── Phone 1 (left) ── */}
      <rect x="55" y="28" width="96" height="204" rx="16" fill="#120636" stroke="#4c1d95" strokeWidth="1.5" />
      <rect x="87" y="32" width="32" height="7" rx="3.5" fill="#0a0420" />
      <rect x="64" y="46" width="78" height="152" rx="10" fill="#1e0c48" />
      {/* Instagram grid in phone 1 */}
      <rect x="65" y="47" width="24" height="24" rx="3" fill="#7c3aed" opacity="0.9" />
      <rect x="91" y="47" width="25" height="24" rx="3" fill="#9333ea" opacity="0.7" />
      <rect x="117" y="47" width="24" height="24" rx="3" fill="#6d28d9" opacity="0.8" />
      <rect x="65" y="73" width="24" height="24" rx="3" fill="#a855f7" opacity="0.6" />
      <rect x="91" y="73" width="25" height="24" rx="3" fill="#7c3aed" opacity="0.85" />
      <rect x="117" y="73" width="24" height="24" rx="3" fill="#4c1d95" opacity="0.9" />
      <rect x="65" y="99" width="24" height="24" rx="3" fill="#6d28d9" opacity="0.7" />
      <rect x="91" y="99" width="25" height="24" rx="3" fill="#9333ea" opacity="0.6" />
      <rect x="117" y="99" width="24" height="24" rx="3" fill="#a78bfa" opacity="0.5" />
      {/* Username + follow */}
      <circle cx="74" cy="136" r="7" fill="#4c1d95" />
      <rect x="84" y="130" width="40" height="5" rx="2" fill="#c4b5fd" opacity="0.7" />
      <rect x="84" y="138" width="28" height="4" rx="2" fill="#c4b5fd" opacity="0.4" />
      <rect x="118" y="128" width="24" height="14" rx="7" fill="#7c3aed" />
      {/* Likes */}
      <rect x="65" y="155" width="55" height="5" rx="2" fill="#ddd6fe" opacity="0.5" />
      <rect x="65" y="163" width="40" height="4" rx="2" fill="#ddd6fe" opacity="0.3" />
      {/* Bottom bar */}
      <rect x="87" y="220" width="32" height="5" rx="2.5" fill="#2d1060" />

      {/* ── Phone 2 (center, taller/featured) ── */}
      <rect x="210" y="14" width="116" height="232" rx="20" fill="#100530" stroke="#7c3aed" strokeWidth="2" />
      <rect x="250" y="19" width="36" height="8" rx="4" fill="#0a0420" />
      <rect x="220" y="34" width="96" height="178" rx="12" fill="#180840" />
      {/* Stories row */}
      {[0,1,2,3].map((i) => (
        <g key={i}>
          <circle cx={231 + i * 24} cy={47} r={10} stroke="#7c3aed" strokeWidth="1.5" fill={i===0?"#7c3aed":"#1e0c48"} opacity={1 - i*0.18} />
          {i === 0 && <rect x={226} y={44} width={10} height={6} rx={2} fill="white" opacity={0.7} />}
        </g>
      ))}
      {/* Big post */}
      <rect x="220" y="62" width="96" height="96" rx="8" fill="#2d1060" />
      <circle cx="268" cy="110" r="32" fill="#7c3aed" opacity="0.25" />
      <circle cx="268" cy="110" r="20" fill="#7c3aed" opacity="0.5" />
      <path d="M260 103l18 7-18 7z" fill="white" opacity="0.9" />
      {/* Post meta */}
      <rect x="222" y="162" width="40" height="6" rx="3" fill="#ddd6fe" opacity="0.6" />
      <rect x="222" y="170" width="65" height="5" rx="2" fill="#ddd6fe" opacity="0.35" />
      <rect x="222" y="178" width="50" height="5" rx="2" fill="#ddd6fe" opacity="0.2" />
      {/* Engagement icons */}
      <circle cx="226" cy="192" r="5" fill="#7c3aed" opacity="0.7" />
      <rect x="234" y="189" width="25" height="5" rx="2" fill="#c4b5fd" opacity="0.5" />
      <circle cx="269" cy="192" r="5" fill="#6d28d9" opacity="0.6" />
      <rect x="277" y="189" width="18" height="5" rx="2" fill="#c4b5fd" opacity="0.4" />
      {/* Home indicator */}
      <rect x="250" y="232" width="36" height="5" rx="2.5" fill="#2d1060" />

      {/* ── Phone 3 (right) ── */}
      <rect x="383" y="30" width="96" height="200" rx="16" fill="#120636" stroke="#4c1d95" strokeWidth="1.5" />
      <rect x="415" y="34" width="32" height="7" rx="3.5" fill="#0a0420" />
      <rect x="392" y="48" width="78" height="150" rx="10" fill="#200950" />
      {/* Reels-style full post */}
      <rect x="392" y="48" width="78" height="150" rx="10" fill="#2d1060" />
      <circle cx="431" cy="123" r="28" fill="#7c3aed" opacity="0.2" />
      <path d="M423 115l20 8-20 8z" fill="white" opacity="0.85" />
      {/* Reel stats (right side) */}
      <circle cx="462" cy="95" r="6" fill="#7c3aed" opacity="0.8" />
      <rect x="457" y="103" width="12" height="5" rx="2" fill="#c4b5fd" opacity="0.5" />
      <circle cx="462" cy="115" r="6" fill="#9333ea" opacity="0.7" />
      <rect x="457" y="123" width="12" height="5" rx="2" fill="#c4b5fd" opacity="0.4" />
      <circle cx="462" cy="135" r="6" fill="#a855f7" opacity="0.6" />
      <rect x="457" y="143" width="12" height="5" rx="2" fill="#c4b5fd" opacity="0.3" />
      {/* Bottom nav */}
      <rect x="415" y="210" width="32" height="5" rx="2.5" fill="#2d1060" />

      {/* ── Floating metric chips ── */}
      <rect x="22" y="22" width="68" height="44" rx="12" fill="#7c3aed" />
      <text x="34" y="39" fontSize="8" fill="white" opacity="0.85">Reach Growth</text>
      <text x="31" y="58" fontSize="18" fontWeight="bold" fill="white">3.2×</text>

      <rect x="456" y="170" width="84" height="40" rx="10" fill="#120636" stroke="#4c1d95" strokeWidth="1" />
      <text x="466" y="184" fontSize="7" fill="#c4b5fd">New Followers</text>
      <text x="466" y="202" fontSize="15" fontWeight="bold" fill="white">+42K</text>

      <rect x="22" y="175" width="80" height="40" rx="10" fill="#120636" stroke="#2d1060" strokeWidth="1" />
      <text x="32" y="189" fontSize="7" fill="#a78bfa">Engagement Rate</text>
      <text x="32" y="207" fontSize="15" fontWeight="bold" fill="#a78bfa">8.4%</text>
    </svg>
  );
}

function LuminoPreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 280" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="lu-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0f0802" />
          <stop offset="100%" stopColor="#1c1204" />
        </linearGradient>
        <linearGradient id="lu-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>
      <rect width="280" height="280" fill="url(#lu-bg)" />
      <circle cx="140" cy="110" r="160" fill="#d97706" opacity="0.04" />

      {/* Big Logo mark */}
      <circle cx="140" cy="95" r="58" fill="#1e1404" stroke="#d97706" strokeWidth="1.5" />
      <circle cx="140" cy="95" r="46" fill="#120e02" />
      <text x="112" y="115" fontSize="44" fontWeight="bold" fill="url(#lu-gold)" fontFamily="Georgia, serif">L</text>
      <circle cx="140" cy="95" r="56" fill="none" stroke="#d97706" strokeWidth="0.5" strokeDasharray="4 3" opacity="0.4" />

      {/* Brand name */}
      <text x="140" y="175" fontSize="16" fontWeight="bold" fill="#f59e0b" textAnchor="middle" fontFamily="Georgia, serif" letterSpacing="6">LUMINO</text>
      <text x="140" y="191" fontSize="7.5" fill="#92400e" textAnchor="middle" letterSpacing="3">PREMIUM LIFESTYLE</text>

      {/* Colour palette */}
      <rect x="60" y="208" width="28" height="28" rx="6" fill="#d97706" />
      <rect x="94" y="208" width="28" height="28" rx="6" fill="#f59e0b" />
      <rect x="128" y="208" width="28" height="28" rx="6" fill="#fef3c7" />
      <rect x="162" y="208" width="28" height="28" rx="6" fill="#78350f" />
      <rect x="196" y="208" width="28" height="28" rx="6" fill="#1c1204" stroke="#d97706" strokeWidth="1" />

      {/* Typography row */}
      <rect x="48" y="248" width="184" height="22" rx="6" fill="#1e1404" />
      <text x="60" y="263" fontSize="9" fill="#f59e0b" fontFamily="Georgia, serif">Aa  Bb  Cc  Dd  Ee  123</text>
    </svg>
  );
}

function SpiceRoutePreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 220" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="sr-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#140006" />
          <stop offset="100%" stopColor="#240010" />
        </linearGradient>
      </defs>
      <rect width="280" height="220" fill="url(#sr-bg)" />
      <circle cx="240" cy="40" r="100" fill="#be185d" opacity="0.07" />

      {/* Browser frame */}
      <rect x="16" y="14" width="248" height="192" rx="10" fill="#1e000e" stroke="#831843" strokeWidth="1" />
      <rect x="16" y="14" width="248" height="26" rx="10" fill="#6b0030" opacity="0.9" />
      {/* Dots */}
      <circle cx="30" cy="27" r="4" fill="#fb7185" opacity="0.8" />
      <circle cx="44" cy="27" r="4" fill="#fbbf24" opacity="0.7" />
      <circle cx="58" cy="27" r="4" fill="#4ade80" opacity="0.6" />
      {/* URL bar */}
      <rect x="72" y="21" width="150" height="12" rx="6" fill="#3d0020" />
      <text x="82" y="30" fontSize="6" fill="#fda4af" opacity="0.7">spiceroute.in</text>

      {/* Website hero inside browser */}
      <rect x="16" y="40" width="248" height="166" fill="#1a0008" />
      {/* Nav bar in site */}
      <rect x="16" y="40" width="248" height="20" fill="#0f0005" />
      <rect x="26" y="47" width="28" height="6" rx="2" fill="#db2777" opacity="0.8" />
      <rect x="78" y="48" width="22" height="4" rx="2" fill="#fda4af" opacity="0.4" />
      <rect x="108" y="48" width="22" height="4" rx="2" fill="#fda4af" opacity="0.4" />
      <rect x="138" y="48" width="22" height="4" rx="2" fill="#fda4af" opacity="0.4" />
      <rect x="210" y="45" width="42" height="10" rx="5" fill="#db2777" />
      {/* Hero section */}
      <text x="34" y="83" fontSize="9" fill="#fce7f3" opacity="0.6" letterSpacing="3">AUTHENTIC INDIAN</text>
      <text x="34" y="100" fontSize="18" fontWeight="bold" fill="#fce7f3" fontFamily="Georgia, serif">SPICE</text>
      <text x="34" y="120" fontSize="18" fontWeight="bold" fill="#db2777" fontFamily="Georgia, serif">ROUTE</text>
      <text x="34" y="137" fontSize="7" fill="#fda4af" opacity="0.7">Where flavour tells a story.</text>
      <rect x="34" y="146" width="64" height="18" rx="9" fill="#db2777" />
      <text x="55" y="158" fontSize="7" fill="white" textAnchor="middle">Reserve Now</text>
      {/* Hero image circle */}
      <circle cx="210" cy="118" r="48" fill="#500020" stroke="#db2777" strokeWidth="1" />
      <circle cx="210" cy="118" r="36" fill="#6b0030" />
      <circle cx="210" cy="118" r="24" fill="#db2777" opacity="0.4" />
      <circle cx="210" cy="100" r="8" fill="#fda4af" opacity="0.5" />
      <circle cx="228" cy="112" r="6" fill="#fb7185" opacity="0.6" />
      <circle cx="198" cy="126" r="7" fill="#e11d48" opacity="0.5" />
      {/* Metric chip */}
      <rect x="160" y="168" width="90" height="26" rx="7" fill="#500020" stroke="#831843" strokeWidth="1" />
      <text x="171" y="179" fontSize="6" fill="#fda4af">Online Reservations</text>
      <text x="171" y="189" fontSize="10" fontWeight="bold" fill="#fb7185">↑ 2.8×</text>
    </svg>
  );
}

function PrimeRealtyPreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 220" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="pr-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#011008" />
          <stop offset="100%" stopColor="#041e10" />
        </linearGradient>
        <linearGradient id="pr-line" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
      </defs>
      <rect width="280" height="220" fill="url(#pr-bg)" />
      <circle cx="240" cy="30" r="130" fill="#059669" opacity="0.05" />

      {/* Chart container */}
      <rect x="18" y="18" width="244" height="130" rx="10" fill="#061a0e" stroke="#065f46" strokeWidth="1" />

      {/* Gridlines */}
      {[40, 60, 80, 100, 120].map((y) => (
        <line key={y} x1="38" y1={y} x2="250" y2={y} stroke="#065f46" strokeWidth="0.5" opacity="0.6" />
      ))}

      {/* Area fill */}
      <path d="M38 128 L60 118 L90 105 L120 88 L155 68 L190 46 L225 30 L250 22 L250 130 L38 130Z" fill="#059669" opacity="0.1" />
      {/* Line */}
      <polyline points="38,128 60,118 90,105 120,88 155,68 190,46 225,30 250,22" stroke="url(#pr-line)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Dots */}
      {[[38,128],[90,105],[155,68],[250,22]].map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r={4} fill="#34d399" stroke="#011008" strokeWidth="1.5" />
      ))}

      {/* #1 badges */}
      <rect x="84" y="88" width="28" height="18" rx="5" fill="#059669" />
      <text x="90" y="100" fontSize="8" fontWeight="bold" fill="white">#1</text>
      <rect x="148" y="50" width="28" height="18" rx="5" fill="#059669" />
      <text x="154" y="62" fontSize="8" fontWeight="bold" fill="white">#1</text>
      <rect x="242" y="12" width="28" height="18" rx="5" fill="#10b981" />
      <text x="248" y="24" fontSize="8" fontWeight="bold" fill="white">#1</text>

      {/* X-axis labels */}
      <text x="32" y="145" fontSize="7" fill="#6ee7b7" opacity="0.6">Jan</text>
      <text x="84" y="145" fontSize="7" fill="#6ee7b7" opacity="0.6">Mar</text>
      <text x="148" y="145" fontSize="7" fill="#6ee7b7" opacity="0.6">Jun</text>
      <text x="238" y="145" fontSize="7" fill="#6ee7b7" opacity="0.6">Oct</text>

      {/* Bottom stat cards */}
      <rect x="18" y="162" width="72" height="44" rx="8" fill="#041a0c" stroke="#065f46" strokeWidth="1" />
      <text x="28" y="177" fontSize="6.5" fill="#6ee7b7" opacity="0.7">Organic Traffic</text>
      <text x="28" y="196" fontSize="17" fontWeight="bold" fill="#34d399">+210%</text>

      <rect x="98" y="162" width="72" height="44" rx="8" fill="#041a0c" stroke="#065f46" strokeWidth="1" />
      <text x="107" y="177" fontSize="6.5" fill="#6ee7b7" opacity="0.7">DA Score</text>
      <text x="107" y="196" fontSize="17" fontWeight="bold" fill="#10b981">42→61</text>

      <rect x="178" y="162" width="84" height="44" rx="8" fill="#041a0c" stroke="#065f46" strokeWidth="1" />
      <text x="188" y="177" fontSize="6.5" fill="#6ee7b7" opacity="0.7">Keywords Ranked</text>
      <text x="188" y="196" fontSize="17" fontWeight="bold" fill="#4ade80">38 #1s</text>
    </svg>
  );
}

function MediCarePreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 220" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="mc-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00060f" />
          <stop offset="100%" stopColor="#051230" />
        </linearGradient>
      </defs>
      <rect width="280" height="220" fill="url(#mc-bg)" />
      <circle cx="140" cy="90" r="150" fill="#0284c7" opacity="0.05" />

      {/* ROAS Gauge arc */}
      <circle cx="140" cy="95" r="66" stroke="#0c2547" strokeWidth="14" fill="none" />
      <circle cx="140" cy="95" r="66" stroke="url(#mc-arc)" strokeWidth="14" fill="none"
        strokeDasharray="290 125" strokeDashoffset="105" strokeLinecap="round" />
      <defs>
        <linearGradient id="mc-arc" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      {/* Center text */}
      <text x="140" y="86" fontSize="8" fill="#7dd3fc" textAnchor="middle" opacity="0.8">ROAS</text>
      <text x="140" y="108" fontSize="30" fontWeight="bold" fill="#38bdf8" textAnchor="middle">4.1×</text>
      <text x="140" y="124" fontSize="7" fill="#0ea5e9" textAnchor="middle" opacity="0.7">in 45 days</text>

      {/* Gauge labels */}
      <text x="60" y="165" fontSize="7" fill="#7dd3fc" opacity="0.5">1×</text>
      <text x="218" y="165" fontSize="7" fill="#7dd3fc" opacity="0.5">5×</text>

      {/* Metric tiles */}
      <rect x="18" y="172" width="68" height="38" rx="8" fill="#061a38" stroke="#0c3460" strokeWidth="1" />
      <text x="36" y="185" fontSize="6.5" fill="#7dd3fc" textAnchor="middle" opacity="0.7">CTR</text>
      <text x="36" y="202" fontSize="15" fontWeight="bold" fill="#38bdf8" textAnchor="middle">2.6%</text>

      <rect x="94" y="172" width="92" height="38" rx="8" fill="#061a38" stroke="#0c3460" strokeWidth="1" />
      <text x="140" y="185" fontSize="6.5" fill="#7dd3fc" textAnchor="middle" opacity="0.7">Cost Per Lead</text>
      <text x="140" y="202" fontSize="15" fontWeight="bold" fill="#38bdf8" textAnchor="middle">₹180</text>

      <rect x="194" y="172" width="68" height="38" rx="8" fill="#061a38" stroke="#0c3460" strokeWidth="1" />
      <text x="228" y="185" fontSize="6.5" fill="#7dd3fc" textAnchor="middle" opacity="0.7">Conv. Rate</text>
      <text x="228" y="202" fontSize="15" fontWeight="bold" fill="#38bdf8" textAnchor="middle">6.8%</text>
    </svg>
  );
}

function EduSparkPreview() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 280 220" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id="es-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#08031a" />
          <stop offset="100%" stopColor="#120838" />
        </linearGradient>
      </defs>
      <rect width="280" height="220" fill="url(#es-bg)" />
      <circle cx="200" cy="60" r="130" fill="#6d28d9" opacity="0.06" />

      {/* 2×2 video grid */}
      {/* Top-left */}
      <rect x="16" y="16" width="116" height="84" rx="8" fill="#1e0c48" stroke="#4c1d95" strokeWidth="1" />
      <rect x="16" y="16" width="116" height="84" rx="8" fill="#2d1060" />
      <circle cx="74" cy="58" r="20" fill="#7c3aed" opacity="0.3" />
      <path d="M66 50l22 8-22 8z" fill="white" opacity="0.85" />
      <rect x="16" y="80" width="116" height="20" rx="0" fill="black" opacity="0.4" />
      <rect x="20" y="87" width="70" height="5" rx="2" fill="#ddd6fe" opacity="0.6" />

      {/* Top-right */}
      <rect x="140" y="16" width="124" height="84" rx="8" fill="#1e0c48" stroke="#4c1d95" strokeWidth="1" />
      <rect x="140" y="16" width="124" height="54" rx="8" fill="#2d1060" />
      <circle cx="202" cy="43" r="16" fill="#7c3aed" opacity="0.35" />
      <path d="M195 36l18 7-18 7z" fill="white" opacity="0.8" />
      <rect x="144" y="73" width="84" height="5" rx="2" fill="#ddd6fe" opacity="0.55" />
      <rect x="144" y="81" width="60" height="4" rx="2" fill="#ddd6fe" opacity="0.3" />

      {/* Bottom-left */}
      <rect x="16" y="110" width="116" height="84" rx="8" fill="#200950" stroke="#4c1d95" strokeWidth="1" />
      <circle cx="74" cy="152" r="24" fill="#9333ea" opacity="0.25" />
      <path d="M65 143l24 9-24 9z" fill="white" opacity="0.8" />
      {/* Progress bar */}
      <rect x="20" y="178" width="108" height="4" rx="2" fill="#1e0c48" />
      <rect x="20" y="178" width="84" height="4" rx="2" fill="#9333ea" />

      {/* Bottom-right — analytics panel */}
      <rect x="140" y="110" width="124" height="84" rx="8" fill="#120636" stroke="#4c1d95" strokeWidth="1" />
      <text x="152" y="126" fontSize="7" fill="#a78bfa" opacity="0.7">ANALYTICS</text>
      <polyline points="148,170 162,158 176,163 192,148 210,136 228,128 252,122" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="252" cy="122" r="4" fill="#a78bfa" />
      <rect x="148" y="174" width="32" height="14" rx="4" fill="#2d1060" />
      <text x="155" y="184" fontSize="6" fill="#c4b5fd">5.4M</text>
      <rect x="186" y="174" width="36" height="14" rx="4" fill="#2d1060" />
      <text x="193" y="184" fontSize="6" fill="#c4b5fd">+48K subs</text>

      {/* Big views badge */}
      <rect x="60" y="4" width="160" height="24" rx="8" fill="#7c3aed" />
      <text x="100" y="20" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle">↑ 5.4× Video Views</text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────
   Data
   ───────────────────────────────────────────────────────── */
const projects = [
  {
    id: 1,
    wide: false,
    category: "Social Media",
    catColor: { bg: "#ede9fe", text: "#6d28d9" },
    title: "FitLife Gym",
    subtitle: "Brand Growth & Community Building",
    industry: "Gyms & Fitness",
    result: "+3.2× Reach",
    accent: "#7c3aed",
    Preview: FitLifePreview,
  },
  {
    id: 2,
    wide: false,
    category: "Branding",
    catColor: { bg: "#fef3c7", text: "#92400e" },
    title: "Lumino",
    subtitle: "Full Brand Identity System",
    industry: "E-Commerce",
    result: "Full Brand Built",
    accent: "#d97706",
    Preview: LuminoPreview,
  },
  {
    id: 3,
    wide: false,
    category: "Web Design",
    catColor: { bg: "#ffe4e6", text: "#be123c" },
    title: "Spice Route",
    subtitle: "Restaurant Website Redesign",
    industry: "Restaurants",
    result: "+2.8× Reservations",
    accent: "#db2777",
    Preview: SpiceRoutePreview,
  },
  {
    id: 4,
    wide: false,
    category: "SEO",
    catColor: { bg: "#d1fae5", text: "#065f46" },
    title: "PrimeRealty",
    subtitle: "Organic Search Dominance",
    industry: "Real Estate",
    result: "+210% Traffic",
    accent: "#059669",
    Preview: PrimeRealtyPreview,
  },
  {
    id: 5,
    wide: false,
    category: "Performance",
    catColor: { bg: "#e0f2fe", text: "#0369a1" },
    title: "MediCare+",
    subtitle: "Paid Ads & Lead Generation",
    industry: "Healthcare",
    result: "4.1× ROAS",
    accent: "#0891b2",
    Preview: MediCarePreview,
  },
  {
    id: 6,
    wide: false,
    category: "Content",
    catColor: { bg: "#ede9fe", text: "#6d28d9" },
    title: "EduSpark",
    subtitle: "Content Strategy & Growth",
    industry: "Education",
    result: "+5.4× Views",
    accent: "#7c3aed",
    Preview: EduSparkPreview,
  },
];

/* ─────────────────────────────────────────────────────────
   Card Component
   ───────────────────────────────────────────────────────── */
function ProjectCard({ project }) {
  const { category, catColor, title, subtitle, industry, result, accent, Preview, wide } = project;
  const previewH = wide ? 270 : 220;

  return (
    <div
      className={`portfolio-card rounded-2xl overflow-hidden flex flex-col service-card${wide ? " md:col-span-2 lg:col-span-2" : ""}`}
      style={{ background: "#ffffff", boxShadow: "0 2px 16px rgba(107,33,217,0.07)" }}
    >
      {/* Preview */}
      <div className="relative overflow-hidden" style={{ height: `${previewH}px`, flexShrink: 0 }}>
        <Preview />
        {/* Hover overlay */}
        <div
          className="port-overlay absolute inset-0 flex items-center justify-center"
          style={{ background: "rgba(10,4,32,0.65)", backdropFilter: "blur(2px)" }}
        >
          
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex flex-col flex-1" style={{ borderTop: `3px solid ${accent}` }}>
        <div className="flex items-start justify-between mb-3">
          <span
            className="inline-block rounded-full font-semibold"
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "10px",
              letterSpacing: "0.05em",
              padding: "4px 12px",
              background: catColor.bg,
              color: catColor.text,
            }}
          >
            {category}
          </span>
          <span
            className="font-bold"
            style={{ fontFamily: "var(--font-inter)", fontSize: "12px", color: accent }}
          >
            ↑ {result}
          </span>
        </div>

        <h3
          className="font-bold text-gray-900 mb-1"
          style={{ fontFamily: "var(--font-readex)", fontSize: "17px", lineHeight: 1.25 }}
        >
          {title}
        </h3>
        <p
          className="text-gray-500 mb-3"
          style={{ fontFamily: "var(--font-inter)", fontSize: "12.5px", lineHeight: 1.5 }}
        >
          {subtitle}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <span
            className="flex items-center gap-1.5"
            style={{ fontFamily: "var(--font-inter)", fontSize: "11.5px", color: "#9ca3af" }}
          >
            <span
              style={{
                display: "inline-block",
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: accent,
              }}
            />
            {industry}
          </span>
          
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   Section
   ───────────────────────────────────────────────────────── */
export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-14 lg:py-20"
      style={{
        background:
          "linear-gradient(135deg, #ffffff 0%, #f5eeff 50%, #ede0ff 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* ── Header ── */}
        <AnimateIn direction="up">
          <div className="text-center mb-12">
            <p
              className="uppercase font-semibold mb-4"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "11px",
                letterSpacing: "0.22em",
                color: "#6b21d9",
              }}
            >
              Our Portfolio
            </p>
            <h2
              className="font-bold text-gray-950 mb-4"
              style={{
                fontFamily: "var(--font-readex)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                lineHeight: 1.1,
              }}
            >
              Work That{" "}
              <span style={{ color: "#6b21d9" }}>Speaks For Itself.</span>
            </h2>
            <p
              className="text-gray-500 mx-auto"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "14.5px",
                lineHeight: 1.8,
                maxWidth: "520px",
              }}
            >
              A snapshot of the brands we've helped grow — from startups finding
              their voice to established businesses scaling their presence.
            </p>
          </div>
        </AnimateIn>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {projects.map((p, i) => (
            <AnimateIn key={p.id} direction="up" delay={i * 80}>
              <ProjectCard project={p} />
            </AnimateIn>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <AnimateIn direction="up">
          <div className="mt-12 text-center">
            <p
              className="text-gray-500 mb-5"
              style={{ fontFamily: "var(--font-inter)", fontSize: "14px" }}
            >
              Want results like these for your business?
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 font-semibold text-white hover:opacity-90"
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "13.5px",
                background: "#6b21d9",
                padding: "13px 30px",
                borderRadius: "10px",
              }}
            >
              Let&apos;s Build Yours
              <span style={{ fontSize: "16px" }}>→</span>
            </a>
          </div>
        </AnimateIn>

      </div>
    </section>
  );
}
