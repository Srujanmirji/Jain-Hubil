import type { ReactNode } from 'react';

const LAYERS = [[40, 80, 120], [25, 60, 100, 135], [50, 110]].map((ys, layer) =>
  ys.map((y) => ({ x: 70 + layer * 90, y })),
);
const LINKS = LAYERS.slice(0, -1).flatMap((nodes, layer) =>
  nodes.flatMap((from) => LAYERS[layer + 1].map((to) => ({ from, to }))),
);
const CHOSEN = [LAYERS[0][1], LAYERS[1][2], LAYERS[2][0]];

const BARS = [34, 52, 44, 70, 62, 92];
const ROWS = [0, 1, 2, 3, 4];

function Frame({ className, children }: { className: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 160" className={`block h-auto w-full ${className}`} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

function AnalyticsGraphic() {
  const points = BARS.map((height, i) => `${55 + i * 42},${118 - height}`).join(' ');
  return (
    <Frame className="bg-jain-navy">
      {[36, 72, 108].map((y) => (
        <line key={y} x1="30" x2="290" y1={y} y2={y} className="stroke-white/15" />
      ))}
      {BARS.map((height, i) => (
        <rect key={i} x={42 + i * 42} y={136 - height} width="26" height={height} className={i === BARS.length - 1 ? 'fill-jain-cta' : 'fill-jain-powder'} />
      ))}
      <polyline points={points} fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-white" />
      {points.split(' ').map((point) => {
        const [cx, cy] = point.split(',');
        return <circle key={point} cx={cx} cy={cy} r="4" strokeWidth="2" className="fill-jain-navy stroke-white" />;
      })}
      <line x1="30" x2="290" y1="136" y2="136" strokeWidth="2" className="stroke-white/50" />
    </Frame>
  );
}

function AiGraphic() {
  return (
    <Frame className="bg-jain-royal">
      {LINKS.map(({ from, to }) => (
        <line key={`${from.x}-${from.y}-${to.y}`} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className="stroke-white/35" />
      ))}
      <polyline points={CHOSEN.map(({ x, y }) => `${x},${y}`).join(' ')} fill="none" strokeWidth="3" className="stroke-jain-cta" />
      {LAYERS.flat().map((node) => (
        <circle key={`${node.x}-${node.y}`} cx={node.x} cy={node.y} r="10" strokeWidth="2.5" className={CHOSEN.includes(node) ? 'fill-jain-cta stroke-white' : 'fill-jain-royal stroke-white'} />
      ))}
    </Frame>
  );
}

function ExcelGraphic() {
  const columns = [62, 122, 182, 242];
  return (
    <Frame className="bg-jain-ice">
      <rect x="30" y="14" width="272" height="20" className="fill-white stroke-jain-powder" />
      <text x="40" y="28.5" fontSize="12" fontWeight="700" className="fill-jain-navy font-sans">=SUM(C1:C4)</text>
      <rect x="30" y="42" width="272" height="106" className="fill-white" />
      <rect x="30" y="42" width="272" height="16" className="fill-jain-navy" />
      {['A', 'B', 'C', 'D'].map((letter, i) => (
        <text key={letter} x={columns[i] + 30} y="54" fontSize="10" fontWeight="700" textAnchor="middle" className="fill-white font-sans">{letter}</text>
      ))}
      <rect x="182" y="58" width="60" height="72" className="fill-jain-ice" />
      {ROWS.map((row) => (
        <g key={row}>
          <text x="46" y={71 + row * 18} fontSize="10" fontWeight="700" textAnchor="middle" className="fill-jain-navy font-sans">{row + 1}</text>
          {columns.slice(0, row === 4 ? 0 : 4).map((x, i) => (
            <rect key={x} x={x + 8} y={64 + row * 18} width={[42, 28, 36, 22][(i + row) % 4]} height="6" className={i === 2 ? 'fill-jain-royal' : 'fill-jain-powder'} />
          ))}
        </g>
      ))}
      {[76, 94, 112, 130, 148].map((y) => (
        <line key={y} x1="30" x2="302" y1={y} y2={y} className="stroke-jain-powder/60" />
      ))}
      {[...columns, 302].map((x) => (
        <line key={x} x1={x} x2={x} y1="58" y2="148" className="stroke-jain-powder/60" />
      ))}
      <rect x="182" y="130" width="60" height="18" strokeWidth="2.5" className="fill-jain-cta stroke-jain-navy" />
      <rect x="239" y="145" width="6" height="6" className="fill-jain-navy" />
    </Frame>
  );
}

const GRAPHICS: Record<string, () => ReactNode> = {
  'vep-business-analytics': AnalyticsGraphic,
  'vep-ai': AiGraphic,
  'vep-advanced-excel': ExcelGraphic,
};

/** Drawing of the tool a programme teaches; programmes without a drawing show none. */
export function ProgrammeGraphic({ programmeId }: { programmeId: string }): ReactNode {
  const Graphic = GRAPHICS[programmeId];
  return Graphic ? <Graphic /> : null;
}
