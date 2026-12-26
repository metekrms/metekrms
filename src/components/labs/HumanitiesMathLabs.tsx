import { useState } from 'react';
import type { LabConfig } from '../../types/curriculum';

// ==================== FRACTIONS & DECIMALS LAB ====================
function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function FractionsLab({ config }: { config: LabConfig }) {
  const [den, setDen] = useState(config.initialParams?.den ?? 8);
  const [num, setNum] = useState(config.initialParams?.num ?? 3);
  const [view, setView] = useState<'bar' | 'circle'>('circle');

  const safeNum = Math.min(num, den);
  const divisor = gcd(safeNum, den);
  const decimal = safeNum / den;
  const percent = decimal * 100;

  const slices = Array.from({ length: den }).map((_, i) => {
    const startAngle = (2 * Math.PI * i) / den - Math.PI / 2;
    const endAngle = (2 * Math.PI * (i + 1)) / den - Math.PI / 2;
    const r = 82;
    const x1 = 100 + r * Math.cos(startAngle);
    const y1 = 100 + r * Math.sin(startAngle);
    const x2 = 100 + r * Math.cos(endAngle);
    const y2 = 100 + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const path =
      den === 1
        ? `M 100 ${100 - r} A ${r} ${r} 0 1 1 99.9 ${100 - r} Z`
        : `M 100 100 L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    return { path, filled: i < safeNum };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-6 flex flex-col items-center gap-4">
        <div className="flex gap-1 p-1 bg-[#EEF1F5] rounded-lg">
          <button
            type="button"
            onClick={() => setView('circle')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              view === 'circle' ? 'bg-white text-[#111827] shadow-xs' : 'text-[#4B5563]'
            }`}
          >
            Daire Modeli
          </button>
          <button
            type="button"
            onClick={() => setView('bar')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              view === 'bar' ? 'bg-white text-[#111827] shadow-xs' : 'text-[#4B5563]'
            }`}
          >
            Şerit Modeli
          </button>
        </div>

        {view === 'circle' ? (
          <svg viewBox="0 0 200 200" className="w-[210px] h-[210px]" aria-label={`${safeNum}/${den} kesir dairesi`}>
            {slices.map((s, i) => (
              <path
                key={i}
                d={s.path}
                fill={s.filled ? '#1E40AF' : '#FFFFFF'}
                stroke="#CBD5E1"
                strokeWidth={1.5}
              />
            ))}
          </svg>
        ) : (
          <div className="w-full max-w-[340px] py-12">
            <div className="flex h-16 w-full rounded-lg overflow-hidden border border-[#CBD5E1]">
              {Array.from({ length: den }).map((_, i) => (
                <div
                  key={i}
                  className={`flex-1 border-r last:border-r-0 border-[#CBD5E1] transition-colors ${
                    i < safeNum ? 'bg-[#1E40AF]' : 'bg-white'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-5 space-y-5">
        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Pay (Seçilen Parça)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{safeNum}</span>
          </div>
          <input
            type="range"
            min={0}
            max={den}
            value={safeNum}
            onChange={(e) => setNum(Number(e.target.value))}
            className="atlas-slider"
          />
        </label>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Payda (Toplam Eş Parça)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{den}</span>
          </div>
          <input
            type="range"
            min={2}
            max={12}
            value={den}
            onChange={(e) => {
              const next = Number(e.target.value);
              setDen(next);
              if (num > next) setNum(next);
            }}
            className="atlas-slider"
          />
        </label>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-[11px] text-[#6B7280]">En Sade</p>
            <p className="font-mono text-lg font-semibold text-[#111827] tabular-nums">
              {safeNum === 0 ? '0' : `${safeNum / divisor}/${den / divisor}`}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7280]">Ondalık</p>
            <p className="font-mono text-lg font-semibold text-[#111827] tabular-nums">
              {decimal.toFixed(2).replace('.', ',')}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7280]">Yüzde</p>
            <p className="font-mono text-lg font-semibold text-[#1E40AF] tabular-nums">
              %{Math.round(percent)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== GEOMETRY & PYTHAGORAS LAB ====================
export function GeometryLab({ config }: { config: LabConfig }) {
  const [a, setA] = useState(config.initialParams?.a ?? 3);
  const [b, setB] = useState(config.initialParams?.b ?? 4);
  const c = Math.sqrt(a * a + b * b);
  const area = (a * b) / 2;
  const perimeter = a + b + c;
  const isPyth = config.mode === 'pythagoras';

  const maxSide = 12;
  const w = (b / maxSide) * 180;
  const h = (a / maxSide) * 150;
  const x0 = 60;
  const y0 = 180;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-6 flex items-center justify-center">
        <svg viewBox="0 0 300 220" className="w-full max-w-[300px] h-auto" aria-label="Dik üçgen ve Pisagor modeli">
          <polygon
            points={`${x0},${y0} ${x0 + w},${y0} ${x0},${y0 - h}`}
            fill="#1E40AF"
            fillOpacity={0.12}
            stroke="#1E40AF"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <polyline
            points={`${x0},${y0 - 12} ${x0 + 12},${y0 - 12} ${x0 + 12},${y0}`}
            fill="none"
            stroke="#111827"
            strokeWidth={1.5}
          />
          <text x={x0 - 16} y={y0 - h / 2} textAnchor="end" className="font-mono text-xs font-semibold fill-[#111827]">
            a={a}
          </text>
          <text x={x0 + w / 2} y={y0 + 18} textAnchor="middle" className="font-mono text-xs font-semibold fill-[#111827]">
            b={b}
          </text>
          <text
            x={x0 + w / 2 + 16}
            y={y0 - h / 2 - 6}
            className="font-mono text-xs font-semibold fill-[#1E40AF]"
          >
            c={c.toFixed(2)}
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Düşey Kenar (a)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{a} br</span>
          </div>
          <input type="range" min={2} max={12} value={a} onChange={(e) => setA(Number(e.target.value))} className="atlas-slider" />
        </label>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Yatay Taban (b)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{b} br</span>
          </div>
          <input type="range" min={2} max={12} value={b} onChange={(e) => setB(Number(e.target.value))} className="atlas-slider" />
        </label>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-xs text-[#6B7280]">{isPyth ? 'a² + b² = c²' : 'Alan (a·b / 2)'}</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums mt-0.5">
              {isPyth ? `${a * a} + ${b * b} = ${a * a + b * b}` : `${area.toFixed(1)} br²`}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">{isPyth ? 'Hipotenüs (c)' : 'Çevre'}</p>
            <p className="font-mono text-sm font-semibold text-[#1E40AF] tabular-nums mt-0.5">
              {isPyth ? `${c.toFixed(2)} br` : `${perimeter.toFixed(1)} br`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== RATIO & PROPORTION LAB ====================
export function RatioLab({ config }: { config: LabConfig }) {
  const [partA, setPartA] = useState(config.initialParams?.partA ?? 3);
  const [partB, setPartB] = useState(config.initialParams?.partB ?? 5);
  const [scale, setScale] = useState(config.initialParams?.scale ?? 2);

  const scaledA = partA * scale;
  const scaledB = partB * scale;
  const total = scaledA + scaledB;
  const pctA = (scaledA / total) * 100;

  return (
    <div className="space-y-6">
      <div className="bg-[#F7F8FA] rounded-xl p-6 space-y-5">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono tabular-nums text-[#374151]">
            <span>A Büyüklüğü: {scaledA} (%{Math.round(pctA)})</span>
            <span>B Büyüklüğü: {scaledB} (%{Math.round(100 - pctA)})</span>
          </div>
          <div className="h-10 rounded-lg overflow-hidden flex border border-[#CBD5E1]">
            <div className="h-full bg-[#1E40AF] transition-all duration-150" style={{ width: `${pctA}%` }} />
            <div className="h-full bg-[#0F766E] transition-all duration-150" style={{ width: `${100 - pctA}%` }} />
          </div>
        </div>

        <p className="text-sm text-[#4B5563]">
          Ölçek çarpanı <span className="font-mono font-semibold text-[#111827]">{scale}×</span> olduğunda miktarlar büyür; ancak{' '}
          <span className="font-mono font-semibold text-[#1E40AF]">
            {scaledA} / {scaledB} = {partA} / {partB} = {(partA / partB).toFixed(2).replace('.', ',')}
          </span>{' '}
          oranı sabit kalır.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <label className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Temel A</span>
            <span className="font-mono tabular-nums">{partA}</span>
          </div>
          <input type="range" min={1} max={10} value={partA} onChange={(e) => setPartA(Number(e.target.value))} className="atlas-slider" />
        </label>
        <label className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Temel B</span>
            <span className="font-mono tabular-nums">{partB}</span>
          </div>
          <input type="range" min={1} max={10} value={partB} onChange={(e) => setPartB(Number(e.target.value))} className="atlas-slider" />
        </label>
        <label className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Çarpan Kat (k)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{scale}×</span>
          </div>
          <input type="range" min={1} max={6} value={scale} onChange={(e) => setScale(Number(e.target.value))} className="atlas-slider" />
        </label>
      </div>
    </div>
  );
}

// ==================== PARABOLA GRAPH LAB ====================
export function ParabolaLab({ config }: { config: LabConfig }) {
  const [a, setA] = useState(config.initialParams?.a ?? 1);
  const [b, setB] = useState(config.initialParams?.b ?? -2);
  const [c, setC] = useState(config.initialParams?.c ?? -3);

  const safeA = a === 0 ? 0.5 : a;
  const r = -b / (2 * safeA);
  const k = safeA * r * r + b * r + c;
  const delta = b * b - 4 * safeA * c;

  const toX = (x: number) => 160 + x * 22;
  const toY = (y: number) => 120 - y * 14;

  const points: string[] = [];
  for (let x = -7; x <= 7; x += 0.2) {
    const y = safeA * x * x + b * x + c;
    if (y >= -10 && y <= 10) {
      points.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-5">
        <svg viewBox="0 0 320 240" className="w-full h-auto" aria-label="Parabol koordinat düzlemi">
          {/* Grid */}
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`vx-${i}`} x1={toX(i - 6)} y1={10} x2={toX(i - 6)} y2={230} stroke="#E2E8F0" strokeWidth={1} />
          ))}
          {Array.from({ length: 15 }).map((_, i) => (
            <line key={`hy-${i}`} x1={12} y1={toY(i - 7)} x2={308} y2={toY(i - 7)} stroke="#E2E8F0" strokeWidth={1} />
          ))}
          {/* Axes */}
          <line x1={12} y1={120} x2={308} y2={120} stroke="#64748B" strokeWidth={1.5} />
          <line x1={160} y1={10} x2={160} y2={230} stroke="#64748B" strokeWidth={1.5} />
          {/* Axis of symmetry */}
          {r >= -6.5 && r <= 6.5 && (
            <line x1={toX(r)} y1={10} x2={toX(r)} y2={230} stroke="#0F766E" strokeWidth={1.2} strokeDasharray="4 4" />
          )}
          {/* Curve */}
          <polyline points={points.join(' ')} fill="none" stroke="#1E40AF" strokeWidth={2.5} />
          {/* Vertex */}
          {r >= -6.5 && r <= 6.5 && k >= -7.5 && k <= 7.5 && (
            <circle cx={toX(r)} cy={toY(k)} r={5} fill="#0F766E" stroke="#FFFFFF" strokeWidth={1.5} />
          )}
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums">
          f(x) = {safeA}x² {b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`}x {c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`}
        </p>

        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>a (Kollar ve Açıklık)</span>
            <span className="font-mono tabular-nums">{safeA}</span>
          </div>
          <input type="range" min={-2} max={2} step={0.5} value={safeA} onChange={(e) => setA(Number(e.target.value) || 0.5)} className="atlas-slider" />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>b (Yatay Kayma)</span>
            <span className="font-mono tabular-nums">{b}</span>
          </div>
          <input type="range" min={-6} max={6} step={1} value={b} onChange={(e) => setB(Number(e.target.value))} className="atlas-slider" />
        </label>
        <label className="block space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>c (y-ekseni Kesimi)</span>
            <span className="font-mono tabular-nums">{c}</span>
          </div>
          <input type="range" min={-5} max={5} step={1} value={c} onChange={(e) => setC(Number(e.target.value))} className="atlas-slider" />
        </label>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-xs text-[#6B7280]">Tepe Noktası T(r, k)</p>
            <p className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
              ({r.toFixed(1)}, {k.toFixed(1)})
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">Diskriminant (Δ)</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums">
              {delta.toFixed(1)} · {delta > 0 ? '2 kök' : delta === 0 ? 'Teğet' : 'Kök yok'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== HISTORY TIMELINE LAB ====================
export function TimelineLab({ config }: { config: LabConfig }) {
  const events = config.timelineEvents ?? [];
  const [idx, setIdx] = useState(0);
  const current = events[idx];
  if (!current) return null;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {events.map((ev, i) => {
          const active = i === idx;
          return (
            <button
              key={ev.year + ev.title}
              type="button"
              onClick={() => setIdx(i)}
              className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                active
                  ? 'border-[#1E40AF] bg-[#1E40AF]/5'
                  : 'border-[#E5E7EB] bg-white hover:border-[#CBD5E1]'
              }`}
            >
              <span className={`font-mono text-xs tabular-nums block ${active ? 'text-[#1E40AF] font-semibold' : 'text-[#6B7280]'}`}>
                {ev.year}
              </span>
              <span className="text-sm font-medium text-[#111827] mt-1 block line-clamp-2">{ev.title}</span>
            </button>
          );
        })}
      </div>

      <div className="bg-[#F7F8FA] rounded-xl p-6 space-y-3">
        <p className="font-mono text-xs text-[#6B7280]">
          {current.year} · {current.place}
        </p>
        <h4 className="font-display text-2xl font-semibold text-[#111827]">{current.title}</h4>
        <p className="text-sm text-[#374151] leading-relaxed">{current.summary}</p>
        <p className="text-sm text-[#0F766E] font-medium pt-2 border-t border-[#E5E7EB]">
          Tarihsel Etkisi: {current.impact}
        </p>
      </div>
    </div>
  );
}

// ==================== SENTENCE / LITERATURE ANALYZER ====================
export function SentenceLab({ config }: { config: LabConfig }) {
  const examples = config.sentenceExamples ?? [];
  const [exIdx, setExIdx] = useState(0);
  const [partIdx, setPartIdx] = useState(0);

  const ex = examples[exIdx];
  if (!ex) return null;
  const activePart = ex.parts[partIdx] ?? ex.parts[0];

  return (
    <div className="space-y-5">
      {examples.length > 1 && (
        <div className="flex flex-wrap gap-1 p-1 bg-[#EEF1F5] rounded-lg w-fit">
          {examples.map((item, i) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setExIdx(i);
                setPartIdx(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                i === exIdx ? 'bg-white text-[#111827] shadow-xs' : 'text-[#4B5563]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      <div className="bg-[#F7F8FA] rounded-xl p-6 flex flex-wrap gap-2.5">
        {ex.parts.map((part, i) => {
          const active = i === partIdx;
          return (
            <button
              key={part.text}
              type="button"
              onClick={() => setPartIdx(i)}
              className={`px-3.5 py-2 rounded-lg text-base font-medium border transition-colors cursor-pointer ${
                active
                  ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#94A3B8]'
              }`}
            >
              {part.text}
            </button>
          );
        })}
      </div>

      <div className="p-5 rounded-xl border border-[#E5E7EB] bg-white space-y-1.5">
        <p className="text-xs font-mono text-[#1E40AF] font-semibold">Seçilen Bölüm · {activePart.role}</p>
        <p className="text-base font-semibold text-[#111827]">“{activePart.text}”</p>
        <p className="text-sm text-[#4B5563] leading-relaxed">{activePart.explanation}</p>
        <p className="text-xs text-[#6B7280] pt-2">{ex.note}</p>
      </div>
    </div>
  );
}

// ==================== ENGLISH TENSE SWITCHER ====================
export function TenseLab({ config }: { config: LabConfig }) {
  const scenarios = config.tenseScenarios ?? [];
  const [idx, setIdx] = useState(1);
  const current = scenarios[idx] ?? scenarios[0];
  if (!current) return null;

  const [before, after] = current.sentence.split(current.highlightedWord);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1 p-1 bg-[#EEF1F5] rounded-lg w-fit">
        {scenarios.map((sc, i) => (
          <button
            key={sc.tenseName}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              i === idx ? 'bg-white text-[#111827] shadow-xs' : 'text-[#4B5563]'
            }`}
          >
            {sc.trLabel}
          </button>
        ))}
      </div>

      <div className="bg-[#F7F8FA] rounded-xl p-6 space-y-4">
        <p className="font-mono text-xs text-[#6B7280]">
          {current.tenseName} · {current.formula}
        </p>
        <p className="font-display text-2xl sm:text-3xl text-[#111827] leading-snug">
          {before}
          <span className="text-[#1E40AF] underline decoration-[#1E40AF]/40 underline-offset-4">
            {current.highlightedWord}
          </span>
          {after}
        </p>
        <p className="text-sm font-medium text-[#374151]">{current.turkish}</p>
        <p className="text-xs text-[#6B7280] pt-2 border-t border-[#E5E7EB]">{current.usage}</p>
      </div>
    </div>
  );
}
