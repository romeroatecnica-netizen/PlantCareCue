import React from 'react';
import type { AnnualMonthSummary } from '../utils/plantCareEngine';

interface SeasonalityChartSvgProps {
  data: AnnualMonthSummary[];
  monthsShort: readonly string[];
  selectedMonth: number;
  onSelectMonth: (month: number) => void;
  legends: {
    thermal: string;
    water: string;
    light: string;
    selected: string;
  };
}

export const SeasonalityChartSvg: React.FC<SeasonalityChartSvgProps> = ({
  data,
  monthsShort,
  selectedMonth,
  onSelectMonth,
  legends,
}) => {
  const width = 760;
  const height = 250;
  const padLeft = 42;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const getX = (idx: number) => padLeft + (idx / 11) * plotW;
  const getY = (pct: number) => padTop + plotH - (Math.max(0, Math.min(100, pct)) / 100) * plotH;

  const buildPath = (extractor: (d: AnnualMonthSummary) => number) =>
    data
      .map((d, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(idx).toFixed(1)} ${getY(extractor(d)).toFixed(1)}`)
      .join(' ');

  const thermalPath = buildPath((d) => d.thermalRiskPct);
  const waterPath = buildPath((d) => d.wateringDemandPct);
  const lightPath = buildPath((d) => d.lightIntensityPct);

  const selIdx = Math.max(0, Math.min(11, selectedMonth - 1));
  const selX = getX(selIdx);

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto select-none"
        role="img"
        aria-label={legends.thermal}
      >
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px] font-mono"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {/* Selected month highlight column */}
        <rect
          x={selX - 18}
          y={padTop}
          width={36}
          height={plotH}
          rx={6}
          fill="#1E40AF"
          fillOpacity="0.07"
        />
        <line
          x1={selX}
          y1={padTop}
          x2={selX}
          y2={padTop + plotH}
          stroke="#1E40AF"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />

        {/* Light curve */}
        <path
          d={lightPath}
          fill="none"
          stroke="#059669"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Watering curve */}
        <path
          d={waterPath}
          fill="none"
          stroke="#1E40AF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Thermal risk curve */}
        <path
          d={thermalPath}
          fill="none"
          stroke="#D97706"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interactive points & month labels */}
        {data.map((d, idx) => {
          const x = getX(idx);
          const isSel = d.month === selectedMonth;
          return (
            <g
              key={d.month}
              onClick={() => onSelectMonth(d.month)}
              className="cursor-pointer"
            >
              <rect
                x={x - 24}
                y={padTop}
                width={48}
                height={plotH + 30}
                fill="transparent"
              />
              <circle
                cx={x}
                cy={getY(d.thermalRiskPct)}
                r={isSel ? 5 : 3}
                fill={isSel ? '#D97706' : '#FFFFFF'}
                stroke="#D97706"
                strokeWidth="2"
              />
              <circle
                cx={x}
                cy={getY(d.wateringDemandPct)}
                r={isSel ? 5 : 3}
                fill={isSel ? '#1E40AF' : '#FFFFFF'}
                stroke="#1E40AF"
                strokeWidth="2"
              />
              <circle
                cx={x}
                cy={getY(d.lightIntensityPct)}
                r={isSel ? 4.5 : 2.5}
                fill={isSel ? '#059669' : '#FFFFFF'}
                stroke="#059669"
                strokeWidth="1.8"
              />
              <text
                x={x}
                y={height - 12}
                textAnchor="middle"
                className={`text-[11px] font-medium ${
                  isSel ? 'fill-blue-800 font-bold' : 'fill-slate-500'
                }`}
              >
                {monthsShort[idx]}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 bg-[#D97706] inline-block" />
          {legends.thermal}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 bg-[#1E40AF] inline-block" />
          {legends.water}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-5 bg-[#059669] inline-block" />
          {legends.light}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-blue-100 border border-blue-800/40 inline-block" />
          {legends.selected}
        </span>
      </div>
    </div>
  );
};
