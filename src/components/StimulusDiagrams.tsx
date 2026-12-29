import React from 'react';
import type { DiagramId, QuestionDiagramId } from '../types';

export const LampShadowDiagram: React.FC = () => {
  // Exact scale: 1m horizontal = 26px, 1m vertical = 19px
  // Origin (0,0) = (64, 240)
  // S = (0, 9) -> (64, 69)
  // Q = (4, 3) -> (168, 183)
  // P = (4, 6) -> (168, 126)
  // Q' = (6, 0) -> (220, 240)
  // P' = (12, 0) -> (376, 240)
  return (
    <svg
      viewBox="0 0 430 305"
      className="w-full h-auto max-w-[460px] mx-auto select-none"
      role="img"
      aria-label="Diagram proyeksi bayangan Lampu S pada garis g melewati sekat vertikal PQ sepanjang 3 meter menuju titik bayangan Q' (x = 6 m) dan P' (12 m) pada lantai"
    >
      <defs>
        <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <marker
          id="dimArrow"
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 7 4 L 1 7 z" fill="#475569" />
        </marker>
      </defs>

      {/* Light cone shading */}
      <polygon
        points="64,69 376,240 220,240"
        fill="#fef3c7"
        fillOpacity="0.45"
      />
      <polygon
        points="168,126 376,240 220,240 168,183"
        fill="#bae6fd"
        fillOpacity="0.38"
      />

      {/* Wall / floor axes */}
      <line x1="64" y1="36" x2="64" y2="240" stroke="#0f172a" strokeWidth="2.5" />
      <line x1="40" y1="240" x2="404" y2="240" stroke="#0f172a" strokeWidth="2.5" />

      {/* Right angle symbol at floor-wall corner */}
      <path d="M 64 226 L 78 226 L 78 240" fill="none" stroke="#0f172a" strokeWidth="1.6" />

      {/* Light rays */}
      <line
        x1="64"
        y1="69"
        x2="376"
        y2="240"
        stroke="#0284c7"
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />
      <line
        x1="64"
        y1="69"
        x2="220"
        y2="240"
        stroke="#0284c7"
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />

      {/* Dashed drop guide under Q */}
      <line
        x1="168"
        y1="183"
        x2="168"
        y2="240"
        stroke="#94a3b8"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />

      {/* Vertical barrier PQ */}
      <line
        x1="168"
        y1="126"
        x2="168"
        y2="183"
        stroke="#0f172a"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="168" cy="126" r="3.5" fill="#0057ff" />
      <circle cx="168" cy="183" r="3.5" fill="#0057ff" />

      {/* Lamp S */}
      <circle cx="64" cy="69" r="16" fill="url(#lampGlow)" />
      <circle cx="64" cy="69" r="5.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />

      {/* Shadow points */}
      <circle cx="220" cy="240" r="4" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
      <circle cx="376" cy="240" r="4" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />

      {/* Labels */}
      <text x="64" y="25" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0f172a">
        Garis g
      </text>
      <text x="12" y="73" fontSize="12" fontWeight="700" fill="#0f172a">
        Lampu S
      </text>
      <text x="176" y="121" fontSize="12" fontWeight="700" fill="#0057ff">
        P
      </text>
      <text x="178" y="187" fontSize="12" fontWeight="700" fill="#0057ff">
        Q
      </text>
      <text x="157" y="159" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#0f172a">
        3 meter
      </text>
      <text x="18" y="236" fontSize="11" fontWeight="600" fill="#475569">
        dinding
      </text>
      <text x="404" y="234" textAnchor="end" fontSize="11" fontWeight="600" fill="#475569">
        lantai
      </text>
      <text x="220" y="258" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284c7">
        Q'
      </text>
      <text x="376" y="258" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284c7">
        P'
      </text>

      {/* Dimension lines */}
      {/* t = 2 m */}
      <line
        x1="170"
        y1="223"
        x2="218"
        y2="223"
        stroke="#475569"
        strokeWidth="1.2"
        markerStart="url(#dimArrow)"
        markerEnd="url(#dimArrow)"
      />
      <text x="194" y="218" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#334155">
        t = 2 m
      </text>

      {/* x = 6 m */}
      <line
        x1="67"
        y1="272"
        x2="217"
        y2="272"
        stroke="#0f172a"
        strokeWidth="1.2"
        markerStart="url(#dimArrow)"
        markerEnd="url(#dimArrow)"
      />
      <line x1="220" y1="262" x2="220" y2="278" stroke="#94a3b8" strokeWidth="1" />
      <text x="142" y="286" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f172a">
        x = 6 meter
      </text>

      {/* Total 12 m */}
      <line
        x1="67"
        y1="294"
        x2="373"
        y2="294"
        stroke="#0057ff"
        strokeWidth="1.2"
        markerStart="url(#dimArrow)"
        markerEnd="url(#dimArrow)"
      />
      <line x1="64" y1="244" x2="64" y2="299" stroke="#94a3b8" strokeWidth="1" />
      <line x1="376" y1="262" x2="376" y2="299" stroke="#94a3b8" strokeWidth="1" />
      <text x="298" y="289" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0057ff">
        Total 12 meter (dari garis g ke P')
      </text>
    </svg>
  );
};

export const CityGridMap: React.FC = () => {
  // 6x6 grid with 56px cell size, offset (44, 34)
  const cell = 56;
  const ox = 44;
  const oy = 34;
  const pt = (gx: number, gy: number) => ({
    x: ox + gx * cell,
    y: oy + (6 - gy) * cell,
  });

  const K = pt(2, 5);
  const L = pt(1, 3);
  const M = pt(2, 1);
  const N = pt(3, 2);
  const O = pt(5, 4);
  const P = pt(5, 1);

  const rKL = (Math.hypot(K.x - L.x, K.y - L.y)) / 2;
  const rKN = (Math.hypot(K.x - N.x, K.y - N.y)) / 2;

  return (
    <div className="w-full overflow-x-auto slim-scroll">
      <svg
        viewBox="0 0 430 430"
        className="w-full h-auto max-w-[420px] mx-auto select-none"
        role="img"
        aria-label="Peta petak 6 kali 6 memuat kota K, L, M, N, O, dan P dengan jalan tol setengah lingkaran KL dan KN, serta jalan lurus LM, MP, PO, NO, dan NP"
      >
        {/* Background */}
        <rect x={ox} y={oy} width={6 * cell} height={6 * cell} fill="#f8fbff" rx="6" />

        {/* Subtle shaded triangle NOP */}
        <polygon
          points={`${N.x},${N.y} ${O.x},${O.y} ${P.x},${P.y}`}
          fill="#dbeafe"
          fillOpacity="0.45"
        />

        {/* Grid lines */}
        {Array.from({ length: 7 }).map((_, i) => (
          <React.Fragment key={i}>
            <line
              x1={ox + i * cell}
              y1={oy}
              x2={ox + i * cell}
              y2={oy + 6 * cell}
              stroke="#cbd5e1"
              strokeWidth={i === 0 || i === 6 ? 1.8 : 1}
            />
            <line
              x1={ox}
              y1={oy + i * cell}
              x2={ox + 6 * cell}
              y2={oy + i * cell}
              stroke="#cbd5e1"
              strokeWidth={i === 0 || i === 6 ? 1.8 : 1}
            />
          </React.Fragment>
        ))}

        {/* Coordinate axis ticks (0..6) for clarity */}
        {Array.from({ length: 7 }).map((_, i) => (
          <React.Fragment key={`t-${i}`}>
            <text
              x={ox + i * cell}
              y={oy + 6 * cell + 16}
              textAnchor="middle"
              fontSize="10"
              fill="#64748b"
              fontFamily="IBM Plex Mono, monospace"
            >
              {i}
            </text>
            <text
              x={ox - 12}
              y={oy + (6 - i) * cell + 4}
              textAnchor="end"
              fontSize="10"
              fill="#64748b"
              fontFamily="IBM Plex Mono, monospace"
            >
              {i}
            </text>
          </React.Fragment>
        ))}

        {/* Straight reference chords (dashed) for semicircular toll arcs */}
        <line
          x1={K.x}
          y1={K.y}
          x2={L.x}
          y2={L.y}
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <line
          x1={K.x}
          y1={K.y}
          x2={N.x}
          y2={N.y}
          stroke="#93c5fd"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Semicircular toll roads (solid electric blue, both bulging cleanly outward) */}
        <path
          d={`M ${K.x} ${K.y} A ${rKL} ${rKL} 0 0 0 ${L.x} ${L.y}`}
          fill="none"
          stroke="#0057ff"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d={`M ${K.x} ${K.y} A ${rKN} ${rKN} 0 0 1 ${N.x} ${N.y}`}
          fill="none"
          stroke="#0057ff"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Straight regular roads */}
        <polyline
          points={`${L.x},${L.y} ${M.x},${M.y} ${P.x},${P.y} ${O.x},${O.y} ${N.x},${N.y} ${P.x},${P.y}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Cities */}
        {[
          { label: 'K', p: K, dx: 0, dy: -13 },
          { label: 'L', p: L, dx: -15, dy: 5 },
          { label: 'M', p: M, dx: 0, dy: 18 },
          { label: 'N', p: N, dx: -12, dy: 17 },
          { label: 'O', p: O, dx: 14, dy: 4 },
          { label: 'P', p: P, dx: 14, dy: 5 },
        ].map((city) => (
          <g key={city.label}>
            <circle
              cx={city.p.x}
              cy={city.p.y}
              r="6"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="2.2"
            />
            <text
              x={city.p.x + city.dx}
              y={city.p.y + city.dy}
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="800"
              fill="#0f172a"
              paintOrder="stroke"
              stroke="#f8fbff"
              strokeWidth="3"
            >
              {city.label}
            </text>
          </g>
        ))}

        {/* Legend at bottom */}
        <g transform="translate(44, 404)">
          <line x1="0" y1="0" x2="24" y2="0" stroke="#0057ff" strokeWidth="3.5" strokeLinecap="round" />
          <text x="30" y="4" fontSize="11" fontWeight="600" fill="#1e293b">
            Jalan tol (½ lingkaran)
          </text>
          <line x1="168" y1="0" x2="192" y2="0" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
          <text x="198" y="4" fontSize="11" fontWeight="600" fill="#1e293b">
            Jalan raya lurus
          </text>
          <text x="336" y="4" textAnchor="end" fontSize="10.5" fontWeight="700" fill="#0057ff">
            MP = 120 km
          </text>
        </g>
      </svg>
    </div>
  );
};

export const LocomotiveWheelsDiagram: React.FC = () => {
  const railY = 178;
  // Wheels strictly proportioned R4 < R3 < R1 = R2
  const wIV = { cx: 88, r: 22, label: 'IV', rad: 'R₄', contact: 'R' };
  const wI = { cx: 168, r: 38, label: 'I', rad: 'R₁', contact: 'P' };
  const wII = { cx: 266, r: 38, label: 'II', rad: 'R₂', contact: '' };
  const wIII = { cx: 344, r: 29, label: 'III', rad: 'R₃', contact: 'Q' };
  const wheels = [wIV, wI, wII, wIII];

  return (
    <svg
      viewBox="0 0 430 225"
      className="w-full h-auto max-w-[460px] mx-auto select-none"
      role="img"
      aria-label="Diagram lokomotif bergerak ke kanan dengan 4 pasang roda: roda IV (R4), roda I (R1), roda II (R2 = R1), dan roda III (R3) beserta titik kontak P, Q, dan R di rel bawah"
    >
      {/* Direction arrow */}
      <g>
        <line x1="286" y1="26" x2="390" y2="26" stroke="#0057ff" strokeWidth="2.4" />
        <polygon points="390,20 404,26 390,32" fill="#0057ff" />
        <text x="338" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0057ff">
          Arah gerak
        </text>
      </g>

      {/* Locomotive cabin */}
      <rect x="46" y="48" width="90" height="82" rx="6" fill="#eff6ff" stroke="#0f172a" strokeWidth="2.4" />
      <rect x="40" y="42" width="102" height="9" rx="3" fill="#0f172a" />
      <rect x="58" y="64" width="28" height="30" rx="3" fill="#bae6fd" stroke="#0f172a" strokeWidth="1.6" />
      <rect x="96" y="64" width="28" height="30" rx="3" fill="#bae6fd" stroke="#0f172a" strokeWidth="1.6" />

      {/* Boiler body */}
      <rect x="136" y="72" width="222" height="58" rx="6" fill="#dbeafe" stroke="#0f172a" strokeWidth="2.4" />
      <path d="M 136 130 L 382 130 L 392 162 L 358 162 L 358 142 L 46 142 L 46 130 Z" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
      {/* Chimney */}
      <path d="M 326 72 L 320 44 L 348 44 L 342 72 Z" fill="#0f172a" />
      {/* Steam dome */}
      <path d="M 218 72 A 16 14 0 0 1 250 72 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />

      {/* Coupling rod */}
      <line
        x1={wI.cx}
        y1={railY - wI.r}
        x2={wII.cx}
        y2={railY - wII.r}
        stroke="#0f172a"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Steel rail */}
      <line x1="20" y1={railY} x2="412" y2={railY} stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" />

      {/* Wheels */}
      {wheels.map((w) => {
        const cy = railY - w.r;
        return (
          <g key={w.label}>
            <circle cx={w.cx} cy={cy} r={w.r} fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
            <circle cx={w.cx} cy={cy} r={w.r - 6} fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
            {/* Spokes */}
            {[0, 60, 120].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={w.cx - Math.cos(rad) * (w.r - 6)}
                  y1={cy - Math.sin(rad) * (w.r - 6)}
                  x2={w.cx + Math.cos(rad) * (w.r - 6)}
                  y2={cy + Math.sin(rad) * (w.r - 6)}
                  stroke="#94a3b8"
                  strokeWidth="1.2"
                />
              );
            })}
            <circle cx={w.cx} cy={cy} r="4" fill="#0f172a" />
            <text
              x={w.cx}
              y={cy - w.r - 8}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="800"
              fill="#0f172a"
              paintOrder="stroke"
              stroke="#dbeafe"
              strokeWidth="3"
            >
              {w.label}
            </text>
            <text
              x={w.cx}
              y={cy + 4}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#0057ff"
              paintOrder="stroke"
              stroke="#ffffff"
              strokeWidth="3"
            >
              {w.rad}
            </text>
            {w.contact && (
              <>
                <circle cx={w.cx} cy={railY} r="4.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
                <text
                  x={w.cx}
                  y={railY + 22}
                  textAnchor="middle"
                  fontSize="12.5"
                  fontWeight="800"
                  fill="#be123c"
                >
                  {w.contact}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const WheelSectorDiagram: React.FC = () => {
  const cx = 130;
  const cy = 115;
  const r = 74;

  // 12 equal sectors like a clock (0 deg = 3 o'clock, +90 deg = 6 o'clock bottom)
  const pointAtHour = (hour: number, radius = r) => {
    const angleDeg = (hour - 3) * 30;
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: cx + Math.cos(rad) * radius,
      y: cy + Math.sin(rad) * radius,
    };
  };

  // Numbered choices clockwise from bottom (6 o'clock)
  const markers = [
    { label: '1', hour: 7 },
    { label: '2', hour: 9 },
    { label: '3', hour: 12 },
    { label: '4', hour: 2 },
    { label: '5', hour: 4 },
  ];

  const startQ = pointAtHour(6);
  const arrowStart = pointAtHour(6.5, r + 11);
  const arrowEnd = pointAtHour(8.6, r + 11);

  return (
    <svg
      viewBox="0 0 260 250"
      className="w-full h-auto max-w-[260px] mx-auto select-none"
      role="img"
      aria-label="Roda III terbagi menjadi 12 sektor sama besar. Titik awal Q berada di bawah (arah jam 6), berputar searah jarum jam dengan titik bernomor 1 di arah jam 7, 2 di arah jam 9, 3 di arah jam 12, 4 di arah jam 2, dan 5 di arah jam 4"
    >
      <defs>
        <marker
          id="cwArrow"
          viewBox="0 0 10 10"
          refX="6"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0057ff" />
        </marker>
      </defs>

      {/* Wheel base */}
      <circle cx={cx} cy={cy} r={r} fill="#f8fbff" stroke="#0f172a" strokeWidth="3" />

      {/* 12 sector lines */}
      {Array.from({ length: 12 }).map((_, i) => {
        const p = pointAtHour(i === 0 ? 12 : i);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={p.x}
            y2={p.y}
            stroke="#cbd5e1"
            strokeWidth={i % 3 === 0 ? 1.6 : 1}
          />
        );
      })}

      {/* Outer clockwise rotation arrow */}
      <path
        d={`M ${arrowStart.x} ${arrowStart.y} A ${r + 11} ${r + 11} 0 0 1 ${arrowEnd.x} ${arrowEnd.y}`}
        fill="none"
        stroke="#0057ff"
        strokeWidth="2.2"
        markerEnd="url(#cwArrow)"
      />
      <text x="12" y="162" fontSize="9.5" fontWeight="700" fill="#0057ff">
        Searah
      </text>
      <text x="12" y="173" fontSize="9.5" fontWeight="700" fill="#0057ff">
        jarum jam
      </text>

      {/* Center hub */}
      <circle cx={cx} cy={cy} r="5" fill="#0f172a" />

      {/* Start marker Q at bottom (6 o'clock) */}
      <line x1={cx - 46} y1={cy + r + 2} x2={cx + 46} y2={cy + r + 2} stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx={startQ.x} cy={startQ.y} r="5.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.8" />
      <text x={startQ.x} y={startQ.y + 24} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#be123c">
        Q (awal)
      </text>
      <text x={startQ.x} y={startQ.y + 37} textAnchor="middle" fontSize="9.5" fill="#64748b">
        12 sektor sama besar
      </text>

      {/* Numbered points 1..5 */}
      {markers.map((m) => {
        const dot = pointAtHour(m.hour, r);
        const label = pointAtHour(m.hour, m.label === '1' ? r + 25 : r + 20);
        return (
          <g key={m.label}>
            <circle cx={dot.x} cy={dot.y} r="5" fill="#0057ff" stroke="#ffffff" strokeWidth="1.8" />
            <text
              x={label.x}
              y={label.y + 4}
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill="#0f172a"
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export const StimulusDiagram: React.FC<{ id: DiagramId }> = ({ id }) => {
  if (id === 'lamp-shadow') return <LampShadowDiagram />;
  if (id === 'city-map') return <CityGridMap />;
  return <LocomotiveWheelsDiagram />;
};

export const QuestionDiagram: React.FC<{ id: QuestionDiagramId }> = ({ id }) => {
  if (id === 'wheel-sector') return <WheelSectorDiagram />;
  return null;
};
