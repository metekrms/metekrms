import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { LabConfig } from '../../types/curriculum';

// ==================== ATOM (BOHR) LAB ====================
const ELEMENTS = [
  { z: 1, symbol: 'H', name: 'Hidrojen', neutrons: 0, group: '1A', period: 1 },
  { z: 2, symbol: 'He', name: 'Helyum', neutrons: 2, group: '8A (Soygaz)', period: 1 },
  { z: 3, symbol: 'Li', name: 'Lityum', neutrons: 4, group: '1A', period: 2 },
  { z: 4, symbol: 'Be', name: 'Berilyum', neutrons: 5, group: '2A', period: 2 },
  { z: 5, symbol: 'B', name: 'Bor', neutrons: 6, group: '3A', period: 2 },
  { z: 6, symbol: 'C', name: 'Karbon', neutrons: 6, group: '4A', period: 2 },
  { z: 7, symbol: 'N', name: 'Azot', neutrons: 7, group: '5A', period: 2 },
  { z: 8, symbol: 'O', name: 'Oksijen', neutrons: 8, group: '6A', period: 2 },
  { z: 9, symbol: 'F', name: 'Flor', neutrons: 10, group: '7A', period: 2 },
  { z: 10, symbol: 'Ne', name: 'Neon', neutrons: 10, group: '8A (Soygaz)', period: 2 },
  { z: 11, symbol: 'Na', name: 'Sodyum', neutrons: 12, group: '1A', period: 3 },
  { z: 12, symbol: 'Mg', name: 'Magnezyum', neutrons: 12, group: '2A', period: 3 },
  { z: 13, symbol: 'Al', name: 'Alüminyum', neutrons: 14, group: '3A', period: 3 },
  { z: 14, symbol: 'Si', name: 'Silisyum', neutrons: 14, group: '4A', period: 3 },
  { z: 15, symbol: 'P', name: 'Fosfor', neutrons: 16, group: '5A', period: 3 },
  { z: 16, symbol: 'S', name: 'Kükürt', neutrons: 16, group: '6A', period: 3 },
  { z: 17, symbol: 'Cl', name: 'Klor', neutrons: 18, group: '7A', period: 3 },
  { z: 18, symbol: 'Ar', name: 'Argon', neutrons: 22, group: '8A (Soygaz)', period: 3 },
  { z: 19, symbol: 'K', name: 'Potasyum', neutrons: 20, group: '1A', period: 4 },
  { z: 20, symbol: 'Ca', name: 'Kalsiyum', neutrons: 20, group: '2A', period: 4 },
];

function getShells(z: number): number[] {
  const caps = [2, 8, 8, 2];
  let rem = z;
  const shells: number[] = [];
  for (const cap of caps) {
    if (rem <= 0) break;
    const count = Math.min(rem, cap);
    shells.push(count);
    rem -= count;
  }
  return shells;
}

export function AtomLab({ config }: { config: LabConfig }) {
  const [z, setZ] = useState(config.initialParams?.z ?? 6);
  const el = ELEMENTS[z - 1];
  const shells = getShells(z);
  const valence = shells[shells.length - 1];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 flex items-center justify-center bg-[#F7F8FA] rounded-xl p-6 min-h-[300px]">
        <svg viewBox="0 0 320 320" className="w-full max-w-[290px] h-auto" aria-label={`${el.name} Bohr atom modeli`}>
          {shells.map((count, sIdx) => {
            const radius = 50 + sIdx * 32;
            return (
              <g key={sIdx}>
                <circle
                  cx={160}
                  cy={160}
                  r={radius}
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth={1.2}
                  strokeDasharray={sIdx === shells.length - 1 ? 'none' : '4 4'}
                />
                {Array.from({ length: count }).map((_, eIdx) => {
                  const angle = (2 * Math.PI * eIdx) / count - Math.PI / 2;
                  const ex = 160 + radius * Math.cos(angle);
                  const ey = 160 + radius * Math.sin(angle);
                  const isValence = sIdx === shells.length - 1;
                  return (
                    <circle
                      key={eIdx}
                      cx={ex}
                      cy={ey}
                      r={isValence ? 6 : 4.5}
                      fill={isValence ? '#1E40AF' : '#475569'}
                    />
                  );
                })}
              </g>
            );
          })}
          <circle cx={160} cy={160} r={24} fill="#111827" />
          <text x={160} y={160} textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" className="font-display font-semibold text-base">
            {el.symbol}
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <div>
          <p className="text-xs font-mono text-[#6B7280] tabular-nums">Atom Numarası Z = {el.z}</p>
          <h4 className="font-display text-2xl font-semibold text-[#111827] mt-0.5">
            {el.name} ({el.symbol})
          </h4>
          <p className="text-sm text-[#4B5563] mt-1">
            {el.period}. periyot · {el.group} grubu
          </p>
        </div>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Proton (Atom Numarası)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{z}</span>
          </div>
          <input
            type="range"
            min={1}
            max={20}
            value={z}
            onChange={(e) => setZ(Number(e.target.value))}
            className="atlas-slider"
          />
        </label>

        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E5E7EB]">
          <div>
            <p className="text-xs text-[#6B7280]">Katman Dizilimi</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums mt-0.5">
              {shells.join(' – ')}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">Değerlik Elektronu</p>
            <p className="font-mono text-sm font-semibold text-[#1E40AF] tabular-nums mt-0.5">
              {valence} elektron
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">Nötron (Ort.)</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums mt-0.5">
              {el.neutrons}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">Kütle Numarası</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums mt-0.5">
              {el.z + el.neutrons}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== pH SCALE LAB ====================
const PH_SAMPLES = [
  { name: 'Mide Asidi', ph: 1.5 },
  { name: 'Limon Suyu', ph: 2.2 },
  { name: 'Sirke', ph: 3.0 },
  { name: 'Kahve', ph: 5.0 },
  { name: 'Saf Su', ph: 7.0 },
  { name: 'Kabartma Tozu', ph: 8.5 },
  { name: 'Sabunlu Su', ph: 10.0 },
  { name: 'Çamaşır Suyu', ph: 12.5 },
];

export function PhLab({ config }: { config: LabConfig }) {
  const [ph, setPh] = useState(config.initialParams?.ph ?? 7);
  const category = ph < 6.8 ? 'Asidik' : ph > 7.2 ? 'Bazik' : 'Nötr';
  const swatchColor =
    ph < 3 ? '#DC2626' : ph < 5.5 ? '#EA580C' : ph < 6.8 ? '#CA8A04' : ph <= 7.2 ? '#0F766E' : ph < 10 ? '#0284C7' : '#1E40AF';
  const hPct = Math.max(4, Math.min(96, ((14 - ph) / 14) * 100));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#6B7280]">Çözelti Durumu</p>
              <p className="font-display text-2xl font-semibold text-[#111827] mt-0.5">
                {category} Ortam
              </p>
            </div>
            <div className="text-right">
              <p className="font-mono text-3xl font-semibold tabular-nums" style={{ color: swatchColor }}>
                pH {ph.toFixed(1)}
              </p>
              <p className="text-xs text-[#6B7280]">
                {ph < 7 ? 'Mavi turnusolu kırmızıya çevirir' : ph > 7 ? 'Kırmızı turnusolu maviye çevirir' : 'Turnusol rengini değiştirmez'}
              </p>
            </div>
          </div>

          <div className="h-4 rounded-full w-full overflow-hidden flex" aria-hidden="true">
            <div className="flex-1 bg-[linear-gradient(to_right,#DC2626_0%,#EA580C_22%,#CA8A04_38%,#0F766E_50%,#0284C7_72%,#1E40AF_100%)]" />
          </div>

          <label className="block space-y-2">
            <input
              type="range"
              min={0}
              max={14}
              step={0.1}
              value={ph}
              onChange={(e) => setPh(Number(e.target.value))}
              className="atlas-slider"
              aria-label="pH değeri seçici"
            />
            <div className="flex justify-between text-xs font-mono text-[#6B7280] tabular-nums">
              <span>0 · Kuvvetli Asit</span>
              <span>7 · Nötr</span>
              <span>14 · Kuvvetli Baz</span>
            </div>
          </label>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs text-[#4B5563] font-mono tabular-nums">
              <span>H⁺ İyon Baskınlığı ({Math.round(hPct)}%)</span>
              <span>OH⁻ ({Math.round(100 - hPct)}%)</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#E5E7EB] overflow-hidden flex">
              <div className="h-full bg-[#DC2626] transition-all duration-150" style={{ width: `${hPct}%` }} />
              <div className="h-full bg-[#1E40AF] transition-all duration-150" style={{ width: `${100 - hPct}%` }} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-medium text-[#6B7280]">Örnek Madde Seçin</p>
          <div className="grid grid-cols-2 gap-2">
            {PH_SAMPLES.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setPh(s.ph)}
                className={`text-left px-3 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                  Math.abs(ph - s.ph) < 0.25
                    ? 'border-[#1E40AF] bg-[#1E40AF]/5 text-[#1E40AF] font-medium'
                    : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#CBD5E1]'
                }`}
              >
                <span className="block truncate">{s.name}</span>
                <span className="font-mono text-xs text-[#6B7280] tabular-nums">pH {s.ph.toFixed(1)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== STATES OF MATTER LAB ====================
const SUBSTANCES = [
  { id: 'su', name: 'Su (H₂O)', melt: 0, boil: 100, min: -30, max: 140 },
  { id: 'oksijen', name: 'Oksijen (O₂)', melt: -218, boil: -183, min: -240, max: -120 },
  { id: 'demir', name: 'Demir (Fe)', melt: 1538, boil: 2862, min: 1000, max: 3200 },
];

export function StatesLab({ config }: { config: LabConfig }) {
  const [subId, setSubId] = useState('su');
  const sub = SUBSTANCES.find((s) => s.id === subId) ?? SUBSTANCES[0];
  const [temp, setTemp] = useState(config.initialParams?.temp ?? 25);

  const stateName = temp < sub.melt ? 'Katı' : temp < sub.boil ? 'Sıvı' : 'Gaz';
  const stateDesc =
    stateName === 'Katı'
      ? 'Tanecikler düzenli kristal örgüde yalnızca titreşim hareketi yapar.'
      : stateName === 'Sıvı'
      ? 'Tanecikler birbirinin üzerinden kayar ve kabın tabanını doldurur.'
      : 'Tanecikler yüksek kinetik enerjiyle tüm ortama serbestçe dağılır.';

  const particlePositions = Array.from({ length: 18 }).map((_, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    if (stateName === 'Katı') {
      return { x: 95 + col * 26, y: 125 + row * 24 };
    }
    if (stateName === 'Sıvı') {
      return {
        x: 68 + col * 36 + ((row * 17) % 14),
        y: 118 + row * 28 + ((col * 9) % 10),
      };
    }
    // Gaz
    return {
      x: 42 + ((i * 53) % 236),
      y: 28 + ((i * 41) % 165),
    };
  });

  const handleSubstance = (id: string) => {
    const next = SUBSTANCES.find((s) => s.id === id)!;
    setSubId(id);
    setTemp(Math.round((next.melt + next.boil) / 2));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-5">
        <svg viewBox="0 0 320 215" className="w-full h-auto" aria-label={`${sub.name} ${stateName} hâli tanecik modeli`}>
          <rect x={24} y={12} width={272} height={190} rx={12} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
          {particlePositions.map((p, idx) => (
            <circle
              key={idx}
              cx={p.x}
              cy={p.y}
              r={stateName === 'Gaz' ? 7 : 8}
              fill={stateName === 'Katı' ? '#1E40AF' : stateName === 'Sıvı' ? '#0F766E' : '#B45309'}
              style={{ transition: 'cx 260ms ease, cy 260ms ease' }}
            />
          ))}
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <div className="flex flex-wrap gap-1 p-1 bg-[#EEF1F5] rounded-lg">
          {SUBSTANCES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleSubstance(s.id)}
              className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                s.id === subId ? 'bg-white text-[#111827] shadow-xs' : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {s.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <div>
          <p className="text-xs font-mono text-[#6B7280] tabular-nums">
            Erime: {sub.melt}°C · Kaynama: {sub.boil}°C
          </p>
          <h4 className="font-display text-2xl font-semibold text-[#111827] mt-1">
            Hâl: {stateName}
          </h4>
          <p className="text-sm text-[#4B5563] mt-1">{stateDesc}</p>
        </div>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Ortam Sıcaklığı</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{temp} °C</span>
          </div>
          <input
            type="range"
            min={sub.min}
            max={sub.max}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            className="atlas-slider"
          />
        </label>
      </div>
    </div>
  );
}

// ==================== OHM'S LAW CIRCUIT LAB ====================
export function OhmLab({ config }: { config: LabConfig }) {
  const [voltage, setVoltage] = useState(config.initialParams?.voltage ?? 12);
  const [resistance, setResistance] = useState(config.initialParams?.resistance ?? 6);
  const current = voltage / resistance;
  const power = voltage * current;
  const highLoad = current > 5;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-6">
        <svg viewBox="0 0 360 210" className="w-full h-auto" aria-label="Ohm yasası elektrik devresi şeması">
          {/* Wire loop */}
          <rect
            x={45}
            y={38}
            width={270}
            height={134}
            rx={14}
            fill="none"
            stroke={highLoad ? '#B91C1C' : '#1E40AF'}
            strokeWidth={3}
          />
          {/* Battery */}
          <rect x={28} y={84} width={34} height={42} fill="#F7F8FA" />
          <line x1={32} y1={96} x2={58} y2={96} stroke="#111827" strokeWidth={3.5} />
          <line x1={38} y1={112} x2={52} y2={112} stroke="#111827" strokeWidth={2} />
          <text x={72} y={108} className="font-mono text-xs fill-[#111827] font-semibold">
            {voltage} V
          </text>

          {/* Resistor zigzag */}
          <rect x={140} y={24} width={80} height={28} fill="#F7F8FA" />
          <polyline
            points="140,38 148,28 158,48 168,28 178,48 188,28 198,48 208,28 216,38"
            fill="none"
            stroke="#111827"
            strokeWidth={2.5}
            strokeLinejoin="round"
          />
          <text x={180} y={66} textAnchor="middle" className="font-mono text-xs fill-[#4B5563]">
            R = {resistance} Ω
          </text>

          {/* Ammeter */}
          <circle cx={180} cy={172} r={20} fill="#FFFFFF" stroke="#111827" strokeWidth={2} />
          <text x={180} y={172} textAnchor="middle" dominantBaseline="central" className="font-mono text-[11px] font-semibold fill-[#111827]">
            A
          </text>
          <text x={180} y={204} textAnchor="middle" className="font-mono text-xs font-semibold fill-[#1E40AF]">
            I = {current.toFixed(2)} A
          </text>
        </svg>
        <p className={`text-xs font-medium text-center mt-2 ${highLoad ? 'text-[#B91C1C]' : 'text-[#0F766E]'}`}>
          {highLoad ? 'Yüksek akım uyarısı: 5 A sınırı aşıldı, direnci artırmanız önerilir.' : 'Nominal akım aralığında güvenli çalışma.'}
        </p>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Gerilim (V)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{voltage} V</span>
          </div>
          <input
            type="range"
            min={2}
            max={36}
            step={1}
            value={voltage}
            onChange={(e) => setVoltage(Number(e.target.value))}
            className="atlas-slider"
          />
        </label>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Direnç (R)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{resistance} Ω</span>
          </div>
          <input
            type="range"
            min={2}
            max={20}
            step={1}
            value={resistance}
            onChange={(e) => setResistance(Number(e.target.value))}
            className="atlas-slider"
          />
        </label>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-xs text-[#6B7280]">Akım (I = V / R)</p>
            <p className="font-mono text-xl font-semibold text-[#111827] tabular-nums">{current.toFixed(2)} A</p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">Güç (P = V · I)</p>
            <p className="font-mono text-xl font-semibold text-[#1E40AF] tabular-nums">{power.toFixed(1)} W</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== PROJECTILE MOTION LAB ====================
export function ProjectileLab({ config }: { config: LabConfig }) {
  const g = 10;
  const [velocity, setVelocity] = useState(config.initialParams?.velocity ?? 28);
  const [angle, setAngle] = useState(config.initialParams?.angle ?? 45);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const rad = (angle * Math.PI) / 180;
  const vx = velocity * Math.cos(rad);
  const vy = velocity * Math.sin(rad);
  const tFlight = (2 * vy) / g;
  const maxH = (vy * vy) / (2 * g);
  const range = (velocity * velocity * Math.sin(2 * rad)) / g;

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const start = performance.now();
    const duration = Math.max(900, tFlight * 360);
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, tFlight]);

  const maxScaleX = 170;
  const maxScaleY = 90;
  const toX = (m: number) => 28 + (m / maxScaleX) * 320;
  const toY = (m: number) => 182 - (m / maxScaleY) * 155;

  const points: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = (tFlight * i) / 40;
    const x = vx * t;
    const y = vy * t - 0.5 * g * t * t;
    points.push(`${toX(x).toFixed(1)},${toY(Math.max(0, y)).toFixed(1)}`);
  }

  const curT = tFlight * progress;
  const curX = vx * curT;
  const curY = Math.max(0, vy * curT - 0.5 * g * curT * curT);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-5 space-y-3">
        <svg viewBox="0 0 368 210" className="w-full h-auto" aria-label="Eğik atış yörünge grafiği">
          <line x1={28} y1={182} x2={348} y2={182} stroke="#94A3B8" strokeWidth={1.5} />
          <line x1={28} y1={24} x2={28} y2={182} stroke="#94A3B8" strokeWidth={1.5} />
          <polyline points={points.join(' ')} fill="none" stroke="#1E40AF" strokeWidth={2.5} strokeDasharray="5 4" />
          <circle cx={toX(curX)} cy={toY(curY)} r={7} fill="#1E40AF" />
          <text x={348} y={198} textAnchor="end" className="font-mono text-[10px] fill-[#6B7280]">
            Yatay Mesafe (m) · g = 10 m/s²
          </text>
        </svg>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (progress >= 1) setProgress(0);
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#1E40AF] text-white rounded-lg hover:bg-[#1E3A8A] transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Duraklat' : 'Atışı Başlat'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setProgress(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#E5E7EB] bg-white text-[#374151] rounded-lg hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Sıfırla
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>İlk Hız (v₀)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{velocity} m/s</span>
          </div>
          <input
            type="range"
            min={10}
            max={40}
            value={velocity}
            onChange={(e) => {
              setVelocity(Number(e.target.value));
              setProgress(0);
              setPlaying(false);
            }}
            className="atlas-slider"
          />
        </label>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Atış Açısı (α)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{angle}°</span>
          </div>
          <input
            type="range"
            min={15}
            max={75}
            value={angle}
            onChange={(e) => {
              setAngle(Number(e.target.value));
              setProgress(0);
              setPlaying(false);
            }}
            className="atlas-slider"
          />
        </label>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-[11px] text-[#6B7280]">Menzil (R)</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums">{range.toFixed(1)} m</p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7280]">Maks. Yük.</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums">{maxH.toFixed(1)} m</p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7280]">Uçuş (t)</p>
            <p className="font-mono text-sm font-semibold text-[#1E40AF] tabular-nums">{tFlight.toFixed(2)} s</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== CELL ORGANELLE LAB ====================
const ORGANELLES = [
  { id: 'cekirdek', name: 'Çekirdek', analogy: 'Yönetim Merkezi', onlyPlant: false, cx: 160, cy: 112, r: 28, color: '#1E40AF', desc: 'DNA’yı taşır ve hücrenin tüm yaşamsal faaliyetlerini denetler.' },
  { id: 'mitokondri', name: 'Mitokondri', analogy: 'Enerji Santrali', onlyPlant: false, cx: 92, cy: 78, r: 16, color: '#B45309', desc: 'Oksijenli solunumla hücrenin ihtiyaç duyduğu ATP enerjisini üretir.' },
  { id: 'ribozom', name: 'Ribozom', analogy: 'Üretim Atölyesi', onlyPlant: false, cx: 224, cy: 148, r: 9, color: '#4B5563', desc: 'Tüm canlı hücrelerde ortak bulunur ve protein sentezler.' },
  { id: 'golgi', name: 'Golgi Aygıtı', analogy: 'Paketleme Birimi', onlyPlant: false, cx: 222, cy: 78, r: 14, color: '#6D28D9', desc: 'Üretilen salgı maddelerini paketler ve hedef noktalara taşır.' },
  { id: 'koful', name: 'Koful', analogy: 'Depo Alanı', onlyPlant: false, cx: 94, cy: 152, r: 18, color: '#0284C7', desc: 'Su, besin ve atık maddeleri depolar; bitki hücresinde merkezi ve büyüktür.' },
  { id: 'kloroplast', name: 'Kloroplast', analogy: 'Güneş Paneli', onlyPlant: true, cx: 248, cy: 112, r: 15, color: '#0F766E', desc: 'Işık enerjisini kullanarak fotosentezle besin ve oksijen üretir.' },
];

export function CellLab() {
  const [cellType, setCellType] = useState<'animal' | 'plant'>('plant');
  const [selectedId, setSelectedId] = useState('cekirdek');
  const visible = ORGANELLES.filter((o) => cellType === 'plant' || !o.onlyPlant);
  const current = visible.find((o) => o.id === selectedId) ?? visible[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-5 space-y-3">
        <div className="flex gap-1 p-1 bg-[#EEF1F5] rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setCellType('plant')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              cellType === 'plant' ? 'bg-white text-[#111827] shadow-xs' : 'text-[#4B5563]'
            }`}
          >
            Bitki Hücresi
          </button>
          <button
            type="button"
            onClick={() => setCellType('animal')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              cellType === 'animal' ? 'bg-white text-[#111827] shadow-xs' : 'text-[#4B5563]'
            }`}
          >
            Hayvan Hücresi
          </button>
        </div>

        <svg viewBox="0 0 320 220" className="w-full h-auto" aria-label="Tıklanabilir hücre kesiti">
          {cellType === 'plant' ? (
            <>
              <rect x={22} y={16} width={276} height={188} rx={24} fill="#ECFDF5" stroke="#0F766E" strokeWidth={5} />
              <rect x={32} y={26} width={256} height={168} rx={18} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.5} />
            </>
          ) : (
            <ellipse cx={160} cy={110} rx={136} ry={88} fill="#FFFFFF" stroke="#64748B" strokeWidth={2.5} />
          )}

          {visible.map((o) => {
            const active = o.id === current.id;
            return (
              <g key={o.id} onClick={() => setSelectedId(o.id)} className="cursor-pointer">
                <circle
                  cx={o.cx}
                  cy={o.cy}
                  r={active ? o.r + 4 : o.r}
                  fill={o.color}
                  fillOpacity={active ? 1 : 0.78}
                  stroke={active ? '#111827' : 'none'}
                  strokeWidth={2}
                />
                <text x={o.cx} y={o.cy + o.r + 14} textAnchor="middle" className="text-[10px] font-medium fill-[#374151]">
                  {o.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <p className="text-xs font-mono text-[#6B7280]">Benzetme · {current.analogy}</p>
        <h4 className="font-display text-2xl font-semibold text-[#111827]">{current.name}</h4>
        <p className="text-sm text-[#4B5563] leading-relaxed">{current.desc}</p>

        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#E5E7EB]">
          {visible.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setSelectedId(o.id)}
              className={`px-3 py-1.5 text-xs rounded-md border transition-colors cursor-pointer ${
                o.id === current.id
                  ? 'border-[#1E40AF] bg-[#1E40AF]/5 text-[#1E40AF] font-medium'
                  : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {o.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== SOLAR SYSTEM ORBIT LAB ====================
const PLANETS = [
  { name: 'Merkür', type: 'Karasal', au: '0,39 AB', period: '88 gün', temp: '167 °C', color: '#64748B', r: 5, dist: 38, fact: 'Atmosferi çok ince olduğu için gündüz ve gece arası sıcaklık farkı 600 °C’yi bulur.' },
  { name: 'Venüs', type: 'Karasal', au: '0,72 AB', period: '225 gün', temp: '465 °C', color: '#B45309', r: 7, dist: 54, fact: 'Yoğun sera etkisi nedeniyle Güneş Sistemi’nin en sıcak gezegenidir.' },
  { name: 'Dünya', type: 'Karasal', au: '1,00 AB', period: '365 gün', temp: '15 °C', color: '#1E40AF', r: 7.5, dist: 72, fact: 'Yüzeyinde sıvı su barındırdığı bilinen tek gezegendir.' },
  { name: 'Mars', type: 'Karasal', au: '1,52 AB', period: '687 gün', temp: '−65 °C', color: '#B91C1C', r: 6, dist: 90, fact: 'Yüzeyindeki demir oksit nedeniyle kızıl renktedir; Olympus Mons buradadır.' },
  { name: 'Jüpiter', type: 'Gaz Devi', au: '5,20 AB', period: '11,9 yıl', temp: '−110 °C', color: '#92400E', r: 12, dist: 112, fact: 'Güneş Sistemi’nin en büyük gezegenidir; 90’dan fazla uydusu vardır.' },
  { name: 'Satürn', type: 'Gaz Devi', au: '9,58 AB', period: '29,4 yıl', temp: '−140 °C', color: '#A16207', r: 10, dist: 134, fact: 'Geniş buz ve kaya halkalarıyla tanınır; ortalama yoğunluğu sudan düşüktür.' },
  { name: 'Uranüs', type: 'Buz Devi', au: '19,2 AB', period: '84 yıl', temp: '−195 °C', color: '#0F766E', r: 8, dist: 152, fact: 'Eksen eğikliği 98° olduğu için yörüngesinde yana yatmış gibi döner.' },
  { name: 'Neptün', type: 'Buz Devi', au: '30,1 AB', period: '165 yıl', temp: '−200 °C', color: '#1D4ED8', r: 8, dist: 168, fact: 'Saatte 2.000 km’ye ulaşan güçlü rüzgârlarıyla en uzak gezegendir.' },
];

export function OrbitLab() {
  const [selected, setSelected] = useState(2);
  const planet = PLANETS[selected];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#0F172A] rounded-xl p-5 flex items-center justify-center">
        <svg viewBox="0 0 380 220" className="w-full h-auto" aria-label="Güneş sistemi gezegen karşılaştırması">
          <circle cx={26} cy={110} r={24} fill="#F59E0B" />
          <line x1={50} y1={110} x2={365} y2={110} stroke="#334155" strokeWidth={1} strokeDasharray="3 4" />
          {PLANETS.map((p, idx) => {
            const cx = 66 + idx * 41;
            const active = idx === selected;
            return (
              <g key={p.name} onClick={() => setSelected(idx)} className="cursor-pointer">
                {active && <circle cx={cx} cy={110} r={p.r + 7} fill="none" stroke="#FFFFFF" strokeWidth={1.5} />}
                <circle cx={cx} cy={110} r={p.r} fill={p.color} />
                {p.name === 'Satürn' && (
                  <ellipse cx={cx} cy={110} rx={16} ry={4} fill="none" stroke="#FDE68A" strokeWidth={2} />
                )}
                <text
                  x={cx}
                  y={144}
                  textAnchor="middle"
                  className={`text-[10px] ${active ? 'fill-white font-semibold' : 'fill-slate-400'}`}
                >
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <p className="text-xs font-mono text-[#6B7280]">{planet.type} Gezegen · {planet.au}</p>
        <h4 className="font-display text-2xl font-semibold text-[#111827]">{planet.name}</h4>
        <p className="text-sm text-[#4B5563] leading-relaxed">{planet.fact}</p>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-xs text-[#6B7280]">Güneş Yılı Süresi</p>
            <p className="font-mono text-sm font-semibold text-[#111827] tabular-nums">{planet.period}</p>
          </div>
          <div>
            <p className="text-xs text-[#6B7280]">Ort. Yüzey Sıcaklığı</p>
            <p className="font-mono text-sm font-semibold text-[#1E40AF] tabular-nums">{planet.temp}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== ATMOSPHERE LAYERS LAB ====================
const LAYERS = [
  { name: 'Troposfer', min: 0, max: 12, temp: '15 °C → −56 °C', color: '#E0F2FE', note: 'Tüm hava olayları, bulutlar ve su buharının yoğunluğu buradadır.' },
  { name: 'Stratosfer', min: 12, max: 50, temp: '−56 °C → −2 °C', color: '#BAE6FD', note: 'Ozon tabakası zararlı UV ışınlarını emer; uzun mesafe uçuşları bu sınırdadır.' },
  { name: 'Mezosfer', min: 50, max: 85, temp: '−2 °C → −90 °C', color: '#7DD3FC', note: 'Meteorlar bu katmana girerken sürtünme nedeniyle yanarak parçalanır.' },
  { name: 'Termosfer', min: 85, max: 600, temp: '−90 °C → 1.000+ °C', color: '#38BDF8', note: 'Kutup ışıkları (Aurora) oluşur ve radyo dalgalarını yansıtan iyonosfer buradadır.' },
  { name: 'Ekzosfer', min: 600, max: 1000, temp: 'Uzay boşluğuna geçiş', color: '#0284C7', note: 'Yer çekiminin çok zayıfladığı, uyduların yörüngede bulunduğu en dış katmandır.' },
];

export function AtmosphereLab() {
  const [idx, setIdx] = useState(0);
  const layer = LAYERS[idx];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 flex flex-col-reverse gap-1.5 bg-[#F7F8FA] rounded-xl p-5">
        {LAYERS.map((l, i) => {
          const active = i === idx;
          return (
            <button
              key={l.name}
              type="button"
              onClick={() => setIdx(i)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all cursor-pointer border ${
                active ? 'border-[#111827] ring-1 ring-[#111827]/15' : 'border-transparent hover:border-[#94A3B8]'
              }`}
              style={{ backgroundColor: l.color }}
            >
              <span className={`text-sm font-semibold ${i >= 4 ? 'text-white' : 'text-[#0F172A]'}`}>
                {l.name}
              </span>
              <span className={`font-mono text-xs tabular-nums ${i >= 4 ? 'text-sky-100' : 'text-[#334155]'}`}>
                {l.min}–{l.max} km
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-5 space-y-4">
        <p className="font-mono text-xs text-[#6B7280] tabular-nums">
          İrtifa · {layer.min} – {layer.max} km
        </p>
        <h4 className="font-display text-2xl font-semibold text-[#111827]">{layer.name}</h4>
        <p className="text-sm text-[#4B5563] leading-relaxed">{layer.note}</p>
        <div className="pt-3 border-t border-[#E5E7EB]">
          <p className="text-xs text-[#6B7280]">Sıcaklık Değişimi</p>
          <p className="font-mono text-base font-semibold text-[#1E40AF] tabular-nums mt-0.5">{layer.temp}</p>
        </div>
      </div>
    </div>
  );
}

// ==================== DNA BASE PAIRING LAB ====================
const BASES = ['A', 'T', 'G', 'C'] as const;
type Base = (typeof BASES)[number];
const PAIR: Record<Base, Base> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const BONDS: Record<Base, number> = { A: 2, T: 2, G: 3, C: 3 };
const BASE_COLOR: Record<Base, string> = { A: '#1E40AF', T: '#0F766E', G: '#B45309', C: '#4B5563' };

export function DnaLab() {
  const [strand, setStrand] = useState<Base[]>(['A', 'T', 'G', 'C', 'A', 'G', 'C', 'T']);
  const totalBonds = strand.reduce((acc, b) => acc + BONDS[b], 0);
  const gcCount = strand.filter((b) => b === 'G' || b === 'C').length;
  const gcPercent = Math.round((gcCount / strand.length) * 100);

  const cycleBase = (idx: number) => {
    setStrand((prev) => {
      const next = [...prev];
      const nextIdx = (BASES.indexOf(next[idx]) + 1) % BASES.length;
      next[idx] = BASES[nextIdx];
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <div className="bg-[#F7F8FA] rounded-xl p-6 overflow-x-auto">
        <div className="flex items-center justify-between gap-3 min-w-[460px]">
          {strand.map((base, idx) => {
            const comp = PAIR[base];
            const bondCount = BONDS[base];
            return (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1">
                <button
                  type="button"
                  onClick={() => cycleBase(idx)}
                  title="Bazı değiştirmek için tıklayın"
                  className="w-11 h-11 rounded-lg text-white font-mono font-semibold text-base transition-transform hover:scale-105 cursor-pointer"
                  style={{ backgroundColor: BASE_COLOR[base] }}
                >
                  {base}
                </button>
                <div className="flex flex-col items-center gap-1 py-1" aria-label={`${bondCount} hidrojen bağı`}>
                  {Array.from({ length: bondCount }).map((_, bIdx) => (
                    <span key={bIdx} className="block w-4 h-0.5 bg-[#94A3B8] rounded" />
                  ))}
                  <span className="font-mono text-[10px] text-[#6B7280]">{bondCount}</span>
                </div>
                <div
                  className="w-11 h-11 rounded-lg border-2 bg-white font-mono font-semibold text-base flex items-center justify-center"
                  style={{ borderColor: BASE_COLOR[comp], color: BASE_COLOR[comp] }}
                >
                  {comp}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-2 border-t border-[#E5E7EB]">
        <div>
          <p className="text-xs text-[#6B7280]">Toplam Hidrojen Bağı</p>
          <p className="font-mono text-xl font-semibold text-[#111827] tabular-nums">{totalBonds}</p>
        </div>
        <div>
          <p className="text-xs text-[#6B7280]">G ≡ C Oranı</p>
          <p className="font-mono text-xl font-semibold text-[#1E40AF] tabular-nums">%{gcPercent}</p>
        </div>
        <div>
          <p className="text-xs text-[#6B7280]">Kural</p>
          <p className="font-mono text-sm font-medium text-[#4B5563] mt-1">A = T (2) · G ≡ C (3)</p>
        </div>
      </div>
    </div>
  );
}
