import React from 'react';

interface PlantCareCueSvgProps {
  indoorTitle: string;
  indoorSub: string;
  terraceTitle: string;
  terraceSub: string;
  outdoorTitle: string;
  outdoorSub: string;
}

export const PlantCareCueSvg: React.FC<PlantCareCueSvgProps> = ({
  indoorTitle,
  indoorSub,
  terraceTitle,
  terraceSub,
  outdoorTitle,
  outdoorSub,
}) => {
  return (
    <svg
      viewBox="0 0 780 230"
      className="w-full h-auto"
      role="img"
      aria-label={`${indoorTitle} · ${terraceTitle} · ${outdoorTitle}`}
    >
      {/* Background grid frame */}
      <rect x="1" y="1" width="778" height="228" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />

      {/* Zone 1: Indoor */}
      <g transform="translate(20, 20)">
        <rect width="232" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
        {/* Window frame */}
        <rect x="20" y="20" width="70" height="84" rx="4" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <line x1="55" y1="20" x2="55" y2="104" stroke="#93C5FD" strokeWidth="1.2" />
        <line x1="20" y1="62" x2="90" y2="62" stroke="#93C5FD" strokeWidth="1.2" />
        {/* Sunbeams */}
        <path d="M96 34L126 52M96 50L124 68" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3 3" />
        {/* Indoor potted plant */}
        <rect x="142" y="88" width="36" height="28" rx="4" fill="#CBD5E1" />
        <rect x="140" y="116" width="40" height="5" rx="2.5" fill="#94A3B8" />
        <path d="M160 88V58" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="148" cy="66" rx="10" ry="6" transform="rotate(-24 148 66)" fill="#059669" />
        <ellipse cx="172" cy="62" rx="10" ry="6" transform="rotate(24 172 62)" fill="#10B981" />
        <text x="16" y="148" className="fill-slate-900 text-[13px] font-bold">
          {indoorTitle}
        </text>
        <text x="16" y="167" className="fill-slate-500 text-[11px]">
          {indoorSub}
        </text>
      </g>

      {/* Zone 2: Terrace */}
      <g transform="translate(274, 20)">
        <rect width="232" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
        {/* Wall & pergola shade */}
        <rect x="18" y="22" width="14" height="98" rx="2" fill="#E2E8F0" />
        <path d="M32 26H188" stroke="#1E40AF" strokeWidth="2.5" strokeDasharray="6 4" />
        <circle cx="192" cy="36" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
        {/* Terrace pot on feet */}
        <rect x="86" y="80" width="44" height="34" rx="5" fill="#D97706" fillOpacity="0.85" />
        <rect x="89" y="114" width="8" height="4" rx="1" fill="#475569" />
        <rect x="119" y="114" width="8" height="4" rx="1" fill="#475569" />
        {/* Lemon tree foliage */}
        <path d="M108 80V58" stroke="#78350F" strokeWidth="2.8" />
        <circle cx="108" cy="52" r="18" fill="#059669" />
        <circle cx="101" cy="50" r="3.5" fill="#FACC15" />
        <circle cx="115" cy="55" r="3.5" fill="#FACC15" />
        <text x="16" y="148" className="fill-slate-900 text-[13px] font-bold">
          {terraceTitle}
        </text>
        <text x="16" y="167" className="fill-slate-500 text-[11px]">
          {terraceSub}
        </text>
      </g>

      {/* Zone 3: Outdoor */}
      <g transform="translate(528, 20)">
        <rect width="232" height="190" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
        {/* Rain & frost cues */}
        <path d="M44 26L40 38M64 24L60 36M84 26L80 38" stroke="#3B82F6" strokeWidth="1.6" strokeLinecap="round" />
        {/* Ground & mulch bed */}
        <path d="M18 112H214" stroke="#78350F" strokeWidth="2" />
        <rect x="74" y="106" width="84" height="6" rx="3" fill="#B45309" fillOpacity="0.6" />
        {/* Outdoor shrub with optional fleece outline */}
        <path d="M116 106V66" stroke="#78350F" strokeWidth="3" />
        <ellipse cx="116" cy="68" rx="26" ry="22" fill="#047857" />
        <ellipse
          cx="116"
          cy="68"
          rx="32"
          ry="28"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="1.4"
          strokeDasharray="4 3"
        />
        <text x="16" y="148" className="fill-slate-900 text-[13px] font-bold">
          {outdoorTitle}
        </text>
        <text x="16" y="167" className="fill-slate-500 text-[11px]">
          {outdoorSub}
        </text>
      </g>
    </svg>
  );
};
