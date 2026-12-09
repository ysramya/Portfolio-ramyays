import Image from "next/image";

/**
 * The foot of the homepage: a little night camp on a hill. Two rolling
 * watercolor hills (an SVG with a turbulence filter so the edges bleed like
 * paint), the yellow tent on the crest with a warm glow at its door, pines on
 * either slope, a few stones and wildflowers, and fireflies drifting above.
 * It fades out at the sides into the night sky. Decorative only.
 */

const flowers = [
  [208, 118, "#e9a3b8"], [232, 124, "#f2d06b"], [262, 120, "#e9a3b8"], [618, 112, "#f2d06b"],
  [646, 118, "#e9a3b8"], [668, 113, "#f5eee0"], [760, 124, "#e9a3b8"], [330, 128, "#f5eee0"],
] as const;

const tufts = [150, 190, 300, 360, 430, 560, 600, 700, 740, 820, 860] as const;

const flies = [
  [22, 30, 0], [36, 14, 1.4], [61, 22, 0.7], [74, 8, 2.1], [86, 26, 1.1], [14, 12, 2.6],
] as const;

export default function CampScene() {
  return (
    <div className="camp" aria-hidden="true">
      <svg className="camp-land" viewBox="0 0 1000 170" preserveAspectRatio="none">
        <defs>
          <filter id="camp-paint" x="-5%" y="-20%" width="110%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018 0.06" numOctaves="3" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <linearGradient id="camp-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2a4630" />
            <stop offset="1" stopColor="#12201a" />
          </linearGradient>
          <linearGradient id="camp-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4f7a45" />
            <stop offset=".45" stopColor="#30512f" />
            <stop offset="1" stopColor="#152418" />
          </linearGradient>
          <radialGradient id="camp-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="rgba(255,196,92,.55)" />
            <stop offset="1" stopColor="rgba(255,196,92,0)" />
          </radialGradient>
        </defs>

        {/* far ridge */}
        <path filter="url(#camp-paint)" fill="url(#camp-back)" d="M0 96 C 120 70, 230 52, 340 66 C 440 78, 520 40, 640 44 C 760 48, 860 80, 1000 70 L1000 170 L0 170 Z" />
        {/* the camp hill */}
        <path filter="url(#camp-paint)" fill="url(#camp-front)" d="M0 150 C 90 128, 170 108, 260 104 C 360 100, 420 84, 500 80 C 590 76, 660 92, 740 104 C 830 116, 920 132, 1000 142 L1000 170 L0 170 Z" />
        {/* a lighter wash along the crest, like the paper showing through */}
        <path filter="url(#camp-paint)" fill="none" stroke="rgba(170,205,140,.35)" strokeWidth="5" strokeLinecap="round" d="M150 116 C 260 102, 360 98, 440 86 C 500 79, 580 78, 650 90" />
        {/* warm light from the tent door spilling onto the grass */}
        <ellipse cx="520" cy="86" rx="120" ry="26" fill="url(#camp-glow)" />

        {/* stones */}
        <g fill="#6d7378" opacity=".85">
          <ellipse cx="300" cy="112" rx="11" ry="6" />
          <ellipse cx="316" cy="115" rx="7" ry="4.5" fill="#888f93" />
          <ellipse cx="702" cy="104" rx="10" ry="5.5" />
          <ellipse cx="402" cy="96" rx="6" ry="3.5" fill="#888f93" />
        </g>
        {/* grass tufts */}
        <g stroke="#8db06f" strokeWidth="1.6" strokeLinecap="round" opacity=".7" fill="none">
          {tufts.map((x) => {
            const y = 150 - Math.sin(((x - 0) / 1000) * Math.PI) * 60 + 6;
            return <path key={x} d={`M${x} ${y} l-3 -9 M${x + 3} ${y} l1 -11 M${x + 6} ${y} l4 -8`} />;
          })}
        </g>
        {/* wildflowers */}
        {flowers.map(([x, y, c]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.2" fill={c} />
        ))}
      </svg>

      <Image src="/img/home/trees-a.webp" alt="" width={800} height={800} sizes="230px" className="camp-trees camp-trees-l" />
      <Image src="/img/home/tent-a.webp" alt="" width={800} height={800} sizes="240px" className="camp-tent" />
      <Image src="/img/home/trees-a.webp" alt="" width={800} height={800} sizes="190px" className="camp-trees camp-trees-r" />

      {flies.map(([x, y, d]) => (
        <span key={`${x}-${y}`} className="camp-fly" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
      ))}
    </div>
  );
}
