import type { CSSProperties, ReactNode } from "react";
import { MODULE_COLORS } from "@/lib/moduleStyle";

const K = "#15161A";
const W = "#fff";
const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Empat pegangan sudut, seperti objek yang sedang dipilih di kanvas. */
function Handles({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g fill={W} stroke={K} strokeWidth="2.5">
      <rect x={x} y={y} width={w} height={h} fill="none" />
      {[[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([a, b]) => (
        <rect key={`${a}-${b}`} x={a - 5} y={b - 5} width="10" height="10" />
      ))}
    </g>
  );
}

const ART: Record<string, ReactNode> = {
  m1: (
    <>
      <path d="M0 74h320M0 112h320M0 178h320" stroke={K} strokeWidth="1.5" strokeDasharray="4 6" opacity=".55" />
      <text x="42" y="178" fontSize="158" fontWeight="700" letterSpacing="-8" fill={K}>
        <tspan>A</tspan>
      </text>
      <g className="p-bob">
        <text x="158" y="178" fontSize="158" fontWeight="700" fill={W} stroke={K} strokeWidth="3">a</text>
      </g>
      <text x="14" y="68" fontSize="11" fontWeight="600" fill={K}>puncak</text>
      <text x="14" y="194" fontSize="11" fontWeight="600" fill={K}>dasar</text>
    </>
  ),
  m2: (
    <>
      <Handles x={42} y={48} w={236} h={144} />
      <rect className="p-widen" x="60" y="66" width="200" height="30" rx="8" fill={K} />
      <rect className="p-widen" style={i(1)} x="60" y="106" width="200" height="30" rx="8" fill={W} />
      <rect className="p-widen" style={i(2)} x="60" y="146" width="200" height="30" rx="8" fill={K} />
    </>
  ),
  m3: (
    <>
      <path className="p-dash" d="M62 74h84q18 0 18 18v52q0 18 18 18h76" fill="none" stroke={K} strokeWidth="4" />
      <path d="M164 118h72" fill="none" stroke={K} strokeWidth="4" strokeDasharray="8 8" />
      <circle cx="50" cy="74" r="24" fill={K} />
      <path d="m164 88 30 30-30 30-30-30Z" fill={W} stroke={K} strokeWidth="4" />
      <rect className="p-bob" x="232" y="94" width="56" height="40" rx="8" fill={W} stroke={K} strokeWidth="4" />
      <circle cx="268" cy="162" r="24" fill={K} />
      <path d="m258 162 7 7 13-14" fill="none" stroke="#FFD04A" strokeWidth="5" />
    </>
  ),
  m4: (
    <>
      {[[34, 40], [116, 40], [198, 40], [34, 126], [116, 126], [198, 126]].map(([x, y], n) => (
        <g key={n} className={n % 2 ? "p-tilt" : undefined} style={i(n)}>
          <rect x={x} y={y} width="70" height="70" fill={n === 4 ? K : W} />
          <path d={`M${x + 12} ${y + 22}h46M${x + 12} ${y + 36}h32`} stroke={n === 4 ? W : K} strokeWidth="4" />
        </g>
      ))}
      <g className="p-look">
        <circle cx="158" cy="118" r="44" fill="rgba(255,255,255,.35)" stroke={K} strokeWidth="8" />
        <path d="m190 150 34 34" stroke={K} strokeWidth="14" strokeLinecap="round" />
      </g>
    </>
  ),
  m5: (
    <>
      <rect x="98" y="22" width="124" height="230" rx="22" fill={W} stroke={K} strokeWidth="5" />
      <path d="M222 240A128 128 0 0 0 98 132v120h124Z" fill={K} opacity=".14" />
      <rect x="116" y="48" width="58" height="10" rx="5" fill={K} />
      <rect x="116" y="68" width="88" height="36" rx="8" fill={K} opacity=".16" />
      <g className="p-bob">
        <circle cx="186" cy="188" r="19" fill={K} />
        <path d="M186 180v16M178 188h16" stroke="#74DDA8" strokeWidth="4" />
      </g>
      <path d="M322 250c-52-8-86-30-104-54-9-12 4-24 16-16l44 24" fill={W} stroke={K} strokeWidth="5" strokeLinejoin="round" />
    </>
  ),
  m6: (
    <>
      <rect x="30" y="36" width="260" height="168" rx="12" fill={W} stroke={K} strokeWidth="4" />
      <path d="M86 36v168" stroke={K} strokeWidth="4" />
      {[60, 80, 100].map((y) => <rect key={y} x="44" y={y} width="28" height="8" rx="4" fill={K} />)}
      <rect x="102" y="54" width="78" height="26" rx="6" fill="#FF9FC4" />
      <rect x="192" y="54" width="78" height="26" rx="6" fill={K} />
      {[52, 84, 64, 100, 74].map((h, n) => (
        <rect key={n} className="p-grow" style={i(n)} x={104 + n * 34} y={194 - h} width="24" height={h} fill={n === 3 ? "#FF9FC4" : K} />
      ))}
    </>
  ),
  m7: (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((n) => {
        const x = 40 + (n % 4) * 62;
        const y = 58 + Math.floor(n / 4) * 62;
        const dark = [0, 3, 5, 6].includes(n);
        return (
          <g key={n} className={n % 3 === 0 ? "p-spin" : undefined} style={i(n)}>
            <rect x={x} y={y} width="54" height="54" rx={n % 2 ? 27 : 8} fill={dark ? K : W} />
            <path d={`M${x + 14} ${y + 27}h26`} stroke={dark ? W : K} strokeWidth="5" />
          </g>
        );
      })}
    </>
  ),
  m8: (
    <>
      <circle cx="118" cy="120" r="70" fill={W} stroke={K} strokeWidth="5" />
      <path d="M118 50a70 70 0 0 1 0 140Z" fill={K} />
      <text x="76" y="138" fontSize="46" fontWeight="700" fill={K}>A</text>
      <text x="126" y="138" fontSize="46" fontWeight="700" fill={W}>A</text>
      {[74, 118, 162].map((y) => <rect key={y} x="216" y={y - 14} width="70" height="28" rx="7" fill={K} />)}
      <rect className="p-bob" x="208" y="52" width="86" height="44" rx="12" fill="none" stroke={K} strokeWidth="4" />
    </>
  ),
  m9: (
    <>
      {[[64, 0], [150, 2], [236, 4], [108, 5], [196, 7]].map(([x, n]) => (
        <circle key={x} className="p-fall" style={i(n)} cx={x} cy="66" r="8" fill={K} />
      ))}
      <path d="M36 70h248l-92 84v58l-64-22v-36Z" fill={W} stroke={K} strokeWidth="5" strokeLinejoin="round" />
      <path d="M66 98h188M100 128h120" stroke={K} strokeWidth="4" />
      <circle className="p-bob" cx="160" cy="176" r="10" fill={K} />
    </>
  ),
  m10: (
    <>
      <rect x="60" y="70" width="200" height="100" fill={W} stroke={K} strokeWidth="4" />
      <path className="p-bob" d="m116 98-26 22 26 22M204 98l26 22-26 22" fill="none" stroke={K} strokeWidth="9" />
      <path d="m170 92-20 56" stroke={K} strokeWidth="9" />
      <path d="M60 46v14m200-14v14M60 53h200M282 70h14m-14 100h14m-7-100v100" stroke={K} strokeWidth="2.5" />
      <rect x="138" y="42" width="44" height="22" fill={K} />
      <text x="160" y="58" textAnchor="middle" fontSize="13" fontWeight="600" fill={W}>200</text>
    </>
  ),
  m11: (
    <>
      <rect x="34" y="124" width="252" height="66" rx="16" fill={W} stroke={K} strokeWidth="4" />
      <rect className="p-type" x="54" y="150" width="136" height="12" rx="6" fill={K} />
      <rect className="p-blink" x="198" y="144" width="4" height="24" fill={K} />
      <rect x="234" y="140" width="36" height="34" rx="10" fill={K} />
      <path d="M252 166v-16m-7 7 7-7 7 7" stroke={W} strokeWidth="4" fill="none" />
      <path className="p-spin" d="M112 40c4 26 10 32 36 36-26 4-32 10-36 36-4-26-10-32-36-36 26-4 32-10 36-36Z" fill={K} />
      <path className="p-tilt" d="M196 58c3 14 6 17 20 20-14 3-17 6-20 20-3-14-6-17-20-20 14-3 17-6 20-20Z" fill={W} />
    </>
  ),
  m12: (
    <>
      {[["-14deg", W, 0], ["12deg", W, 1], ["0deg", K, 2]].map(([r, fill, n]) => (
        <g key={String(n)} className="p-fan" style={{ "--r": r, "--i": 0 } as CSSProperties}>
          <rect x="102" y="40" width="116" height="156" rx="8" fill={fill as string} stroke={K} strokeWidth="4" />
          <rect x="118" y="58" width="84" height="54" rx="4" fill="#FF8F80" />
          <path d="M118 132h84M118 150h60M118 168h72" stroke={fill === K ? W : K} strokeWidth="6" />
        </g>
      ))}
    </>
  ),
};

export function Poster({ id, className = "" }: { id: string; className?: string }) {
  return (
    <div className={`poster aspect-[4/3] ${className}`} style={{ background: MODULE_COLORS[id] }}>
      <svg viewBox="0 0 320 240" aria-hidden="true" fontFamily="inherit">
        {ART[id]}
      </svg>
    </div>
  );
}
