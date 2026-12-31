import React from "react";

export const INK = "#1A1817";

export const ContactShadow: React.FC<{ x: number; y: number; rx?: number; ry?: number }> = ({
  x,
  y,
  rx = 72,
  ry = 18,
}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="rgba(26, 20, 18, 0.28)" />;

export const Sandwich: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
}> = ({ x = 0, y = 0, scale = 1, rotation = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
    <polygon
      points="0,-58 -52,38 52,38"
      fill="#FFFDF5"
      stroke={INK}
      strokeWidth={5.5}
      strokeLinejoin="round"
    />
    <polygon
      points="0,-54 48,35 28,35 -6,-42"
      fill="#F5E5B8"
      stroke={INK}
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
    <polygon points="-2,-48 -46,34 -33,34 2,-36" fill="#54B948" />
    <polygon points="0,-42 -33,34 -22,34 5,-30" fill="#E84B35" />
    <polygon points="3,-36 -22,34 -11,34 9,-24" fill="#FAD23C" />
    <circle cx={14} cy={8} r={14} fill="#FFE27A" stroke={INK} strokeWidth={2.5} />
    <circle cx={10} cy={6} r={2} fill={INK} />
    <circle cx={18} cy={6} r={2} fill={INK} />
    <path d="M 9 12 Q 14 17 19 12" fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
    <rect x={-40} y={24} width={80} height={11} rx={3} fill="#E64632" opacity={0.9} />
    <line x1={-46} y1={35} x2={46} y2={35} stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </g>
);

export const RedFloralBag: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  open?: boolean;
  sandwichStickingOut?: boolean;
}> = ({ x = 0, y = 0, scale = 1, open = false, sandwichStickingOut = false }) => {
  const flower = (fx: number, fy: number, fs = 1) => (
    <g transform={`translate(${fx}, ${fy}) scale(${fs})`}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <circle
          key={deg}
          cx={Math.cos((deg * Math.PI) / 180) * 11}
          cy={Math.sin((deg * Math.PI) / 180) * 11}
          r={8}
          fill="#FFFFFF"
        />
      ))}
      <circle cx={0} cy={0} r={6.5} fill="#F7C531" />
    </g>
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={96} rx={96} ry={16} fill="rgba(26,20,18,0.28)" />
      {!open && (
        <>
          <path
            d="M -42 -42 C -42 -96, 42 -96, 42 -42"
            fill="none"
            stroke="#B52B1D"
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M -42 -42 C -42 -96, 42 -96, 42 -42"
            fill="none"
            stroke={INK}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </>
      )}

      {sandwichStickingOut && (
        <g transform="translate(10, -56) rotate(14) scale(1.22)">
          <Sandwich />
        </g>
      )}

      {open && (
        <ellipse
          cx={0}
          cy={-34}
          rx={118}
          ry={28}
          fill="#4E120C"
          stroke={INK}
          strokeWidth={6}
        />
      )}

      <path
        d={
          open
            ? "M -118 -32 C -138 35, -114 98, 0 104 C 114 98, 138 35, 118 -32 Z"
            : "M -84 -44 L 84 -44 L 106 72 C 108 86, 98 94, 82 94 L -82 94 C -98 94, -108 86, -106 72 Z"
        }
        fill="#E63B28"
        stroke={INK}
        strokeWidth={6.5}
        strokeLinejoin="round"
      />
      <path
        d={
          open
            ? "M -104 58 C -70 96, 70 96, 104 58 C 85 95, -85 95, -104 58 Z"
            : "M -100 66 L 100 66 L 94 88 L -94 88 Z"
        }
        fill="#B82516"
        opacity={0.55}
      />

      {open ? (
        <g>
          <path
            d="M -118 -32 Q 0 -64 118 -32"
            fill="none"
            stroke="#F7C531"
            strokeWidth={15}
            strokeLinecap="round"
          />
          <path
            d="M -118 -32 Q 0 -64 118 -32"
            fill="none"
            stroke={INK}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <circle cx={-12} cy={-56} r={13} fill="#F7C531" stroke={INK} strokeWidth={4.5} />
          <circle cx={12} cy={-56} r={13} fill="#F7C531" stroke={INK} strokeWidth={4.5} />
        </g>
      ) : (
        <rect
          x={-84}
          y={-48}
          width={168}
          height={14}
          rx={6}
          fill="#F7C531"
          stroke={INK}
          strokeWidth={4.5}
        />
      )}

      {flower(-54, 28, 1.05)}
      {flower(12, 52, 0.96)}
      {flower(64, 18, 1.0)}
      {open && flower(-6, 4, 0.92)}
    </g>
  );
};

export const CashStack: React.FC<{
  x?: number;
  y?: number;
  rotation?: number;
  scale?: number;
}> = ({ x = 0, y = 0, rotation = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
    {/* 3D Thick Stack Side */}
    <rect x={-96} y={-28} width={192} height={84} rx={8} fill="#DFC378" stroke={INK} strokeWidth={5.5} />
    <line x1={-92} y1={22} x2={92} y2={22} stroke="#B89748" strokeWidth={3} />
    <line x1={-92} y1={34} x2={92} y2={34} stroke="#B89748" strokeWidth={3} />
    <line x1={-92} y1={46} x2={92} y2={46} stroke="#B89748" strokeWidth={3} />
    {/* Top Bill Face */}
    <rect x={-96} y={-46} width={192} height={68} rx={7} fill="#FDF6C3" stroke={INK} strokeWidth={5.5} />
    <rect x={-82} y={-36} width={164} height={48} rx={4} fill="none" stroke="#C28B41" strokeWidth={3.5} />
    {/* Paper Money Band Around Middle */}
    <rect x={-24} y={-46} width={48} height={102} fill="#F5B841" stroke={INK} strokeWidth={4} />
    <text
      x={-54}
      y={-6}
      textAnchor="middle"
      fontSize={22}
      fontWeight={800}
      fontFamily="'LINESeedSansTH', sans-serif"
      fill="#7A4F1C"
    >
      ฿1000
    </text>
    <text
      x={56}
      y={-6}
      textAnchor="middle"
      fontSize={20}
      fontWeight={800}
      fontFamily="sans-serif"
      fill="#7A4F1C"
    >
      1000
    </text>
  </g>
);

export const CashBill: React.FC<{
  x?: number;
  y?: number;
  rotation?: number;
  scale?: number;
}> = ({ x = 0, y = 0, rotation = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`}>
    <rect x={-68} y={-34} width={136} height={68} rx={6} fill="#FDF6C3" stroke={INK} strokeWidth={4.5} />
    <rect x={-58} y={-25} width={116} height={50} rx={4} fill="none" stroke="#C28B41" strokeWidth={3.5} />
    <circle cx={0} cy={0} r={18} fill="#EED793" stroke="#C28B41" strokeWidth={2.5} />
    <text
      x={0}
      y={8}
      textAnchor="middle"
      fontSize={22}
      fontWeight={800}
      fontFamily="'LINESeedSansTH', sans-serif"
      fill="#7A4F1C"
    >
      ฿1000
    </text>
  </g>
);

export const Sparkle: React.FC<{
  x: number;
  y: number;
  scale?: number;
  color?: string;
}> = ({ x, y, scale = 1, color = "#FFD93B" }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path
      d="M 0 -28 Q 4 -4 28 0 Q 4 4 0 28 Q -4 4 -28 0 Q -4 -4 0 -28 Z"
      fill={color}
      stroke={INK}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </g>
);

export const CalendarSign: React.FC<{
  thaiDay: string;
  engDay: string;
  accentColor: string;
  flipProgress?: number;
}> = ({ thaiDay, engDay, accentColor, flipProgress = 1 }) => (
  <g transform={`translate(540, 215) scale(1, ${Math.max(0.05, flipProgress)})`}>
    <rect x={-230} y={-150} width={26} height={60} fill="#363B47" stroke={INK} strokeWidth={5} />
    <rect x={204} y={-150} width={26} height={60} fill="#363B47" stroke={INK} strokeWidth={5} />
    <rect x={-334} y={-100} width={680} height={228} rx={18} fill="rgba(0,0,0,0.22)" />
    <rect
      x={-344}
      y={-110}
      width={688}
      height={224}
      rx={18}
      fill="#38343A"
      stroke={INK}
      strokeWidth={9}
    />
    <rect x={-318} y={-86} width={636} height={176} rx={10} fill="#FFFDF8" />
    <text
      x={-48}
      y={32}
      textAnchor="middle"
      fontSize={106}
      fontWeight={800}
      fontFamily="'LINESeedSansTH', sans-serif"
      fill="#1F1D20"
    >
      {thaiDay}
    </text>
    <text
      x={198}
      y={28}
      textAnchor="middle"
      fontSize={64}
      fontWeight={800}
      fontFamily="'LINESeedSansTH', sans-serif"
      fill={accentColor}
    >
      {engDay}
    </text>
  </g>
);
