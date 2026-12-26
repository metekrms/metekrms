import { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import type { LabConfig } from '../../types/curriculum';

// ==================== STATISTICS & DATA GRAPH LAB ====================
export function StatisticsLab({ config }: { config: LabConfig }) {
  const defaultValues =
    config.mode === 'primary'
      ? [6, 9, 4, 8, 5]
      : [14, 22, 18, 28, 18];
  const labels =
    config.mode === 'primary'
      ? ['Elma', 'Armut', 'Muz', 'Çilek', 'Kiraz']
      : ['Pzt', 'Sal', 'Çar', 'Per', 'Cum'];

  const [values, setValues] = useState<number[]>(defaultValues);

  const sum = values.reduce((a, b) => a + b, 0);
  const mean = sum / values.length;
  const sorted = [...values].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)];
  const range = sorted[sorted.length - 1] - sorted[0];
  const maxVal = Math.max(10, ...values);

  const updateValue = (idx: number, next: number) => {
    setValues((prev) => prev.map((v, i) => (i === idx ? next : v)));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-6 space-y-4">
        <div className="h-[210px] flex items-end justify-between gap-4 px-2 pt-6 border-b border-[#CBD5E1]">
          {values.map((val, i) => {
            const heightPct = Math.round((val / maxVal) * 100);
            return (
              <div key={labels[i]} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="font-mono text-xs font-semibold text-[#111827] tabular-nums">
                  {val}
                </span>
                <div
                  className="w-full max-w-[52px] rounded-t-md bg-[#1E40AF] transition-all duration-150"
                  style={{ height: `${Math.max(4, heightPct)}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-4 px-2">
          {labels.map((label) => (
            <span key={label} className="flex-1 text-center text-xs font-medium text-[#4B5563]">
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-4">
        <div className="space-y-2.5">
          {labels.map((label, i) => (
            <label key={label} className="block space-y-1">
              <div className="flex justify-between text-xs font-medium text-[#374151]">
                <span>{label}</span>
                <span className="font-mono tabular-nums text-[#1E40AF]">{values[i]}</span>
              </div>
              <input
                type="range"
                min={1}
                max={config.mode === 'primary' ? 15 : 40}
                value={values[i]}
                onChange={(e) => updateValue(i, Number(e.target.value))}
                className="atlas-slider"
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E5E7EB]">
          <div>
            <p className="text-[11px] text-[#6B7280]">Ortalama</p>
            <p className="font-mono text-base font-semibold text-[#111827] tabular-nums">
              {mean.toFixed(1).replace('.', ',')}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7280]">Ortanca</p>
            <p className="font-mono text-base font-semibold text-[#111827] tabular-nums">{median}</p>
          </div>
          <div>
            <p className="text-[11px] text-[#6B7280]">Açıklık</p>
            <p className="font-mono text-base font-semibold text-[#1E40AF] tabular-nums">{range}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== ALGORITHM & FLOWCHART LAB ====================
export function AlgorithmLab({ config }: { config: LabConfig }) {
  const [inputNum, setInputNum] = useState(config.initialParams?.n ?? 12);
  const [step, setStep] = useState(0);

  const isEven = inputNum % 2 === 0;
  const result = isEven ? inputNum / 2 : inputNum * 3 + 1;

  const steps = [
    {
      label: 'Başla ve Veri Al',
      detail: `Girdi olarak n = ${inputNum} sayısı okunur ve belleğe yazılır.`,
      state: `n = ${inputNum}`,
    },
    {
      label: 'Koşul Kontrolü',
      detail: `n mod 2 == 0 mı? (${inputNum} / 2 kalanı: ${inputNum % 2}). Koşul ${isEven ? 'DOĞRU' : 'YANLIŞ'} değerlendirilir.`,
      state: isEven ? 'Çift Dalı' : 'Tek Dalı',
    },
    {
      label: isEven ? 'İşlem (Çift Sayı)' : 'İşlem (Tek Sayı)',
      detail: isEven
        ? `Sayı çift olduğu için 2’ye bölünür: ${inputNum} ÷ 2 = ${result}.`
        : `Sayı tek olduğu için 3 katının 1 fazlası alınır: 3 × ${inputNum} + 1 = ${result}.`,
      state: `sonuç = ${result}`,
    },
    {
      label: 'Çıktı ve Bitir',
      detail: `Hesaplanan yeni değer (${result}) ekrana yazdırılır ve algoritma sonlandırılır.`,
      state: 'Tamamlandı',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-2.5 bg-[#F7F8FA] rounded-xl p-5">
        {steps.map((s, idx) => {
          const active = idx === step;
          const passed = idx < step;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setStep(idx)}
              className={`w-full text-left px-4 py-3.5 rounded-lg border transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                active
                  ? 'border-[#1E40AF] bg-white shadow-xs'
                  : passed
                  ? 'border-[#0F766E]/40 bg-[#ECFDF5]/60'
                  : 'border-[#E5E7EB] bg-white/70 hover:border-[#CBD5E1]'
              }`}
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#6B7280] tabular-nums">
                  Adım {idx + 1} · {passed ? 'İşlendi' : active ? 'Aktif' : 'Bekliyor'}
                </p>
                <p className="text-sm font-semibold text-[#111827] mt-0.5">{s.label}</p>
              </div>
              <span className="font-mono text-xs font-medium text-[#1E40AF] whitespace-nowrap shrink-0">
                {s.state}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-5 space-y-5">
        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Başlangıç Sayısı (n)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">{inputNum}</span>
          </div>
          <input
            type="range"
            min={1}
            max={40}
            value={inputNum}
            onChange={(e) => {
              setInputNum(Number(e.target.value));
              setStep(0);
            }}
            className="atlas-slider"
          />
        </label>

        <div className="p-4 rounded-xl border border-[#E5E7EB] bg-white space-y-1.5">
          <p className="text-xs font-mono text-[#1E40AF]">Adım {step + 1} Açıklaması</p>
          <p className="text-sm text-[#374151] leading-relaxed">{steps[step].detail}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep((s) => (s < steps.length - 1 ? s + 1 : 0))}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] cursor-pointer"
          >
            {step < steps.length - 1 ? 'Sonraki Adım' : 'Başa Dön'}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#E5E7EB] bg-white text-[#374151] rounded-lg hover:bg-[#F3F4F6] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Sıfırla
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== FLUIDS, DENSITY & BUOYANCY LAB ====================
export function FluidLab({ config }: { config: LabConfig }) {
  const [objectDensity, setObjectDensity] = useState(config.initialParams?.obj ?? 0.7);
  const [liquidDensity, setLiquidDensity] = useState(config.initialParams?.liq ?? 1.0);

  const ratio = Math.min(1, objectDensity / liquidDensity);
  const status =
    objectDensity < liquidDensity
      ? 'Yüzer'
      : Math.abs(objectDensity - liquidDensity) < 0.05
      ? 'Askıda Kalır'
      : 'Batar';

  const blockTop =
    status === 'Batar'
      ? 148
      : status === 'Askıda Kalır'
      ? 105
      : 72 + (ratio - 0.5) * 44;

  const submergedPct = Math.round(ratio * 100);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-7 bg-[#F7F8FA] rounded-xl p-6 flex items-center justify-center">
        <svg viewBox="0 0 320 220" className="w-full max-w-[320px] h-auto" aria-label="Sıvı içinde yoğunluk ve kaldırma kuvveti modeli">
          {/* Beaker */}
          <rect x={68} y={32} width={184} height={164} rx={8} fill="#FFFFFF" stroke="#64748B" strokeWidth={2} />
          {/* Liquid */}
          <rect
            x={70}
            y={84}
            width={180}
            height={110}
            rx={6}
            fill={liquidDensity >= 1.2 ? '#0F766E' : '#0284C7'}
            fillOpacity={0.22}
          />
          <line x1={70} y1={84} x2={250} y2={84} stroke="#0284C7" strokeWidth={2} />
          {/* Object */}
          <rect
            x={132}
            y={Math.max(42, Math.min(148, blockTop))}
            width={56}
            height={44}
            rx={6}
            fill="#1E40AF"
            style={{ transition: 'y 220ms ease' }}
          />
          <text
            x={160}
            y={Math.max(42, Math.min(148, blockTop)) + 26}
            textAnchor="middle"
            className="font-mono text-[11px] font-semibold fill-white"
          >
            {objectDensity.toFixed(1)}
          </text>
          <text x={160} y={214} textAnchor="middle" className="font-mono text-[11px] fill-[#4B5563]">
            Sıvı yoğunluğu: {liquidDensity.toFixed(1)} g/cm³
          </text>
        </svg>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <div>
          <p className="font-mono text-xs text-[#6B7280]">Denge Durumu</p>
          <h4 className="font-display text-2xl font-semibold text-[#111827] mt-0.5">{status}</h4>
          <p className="text-sm text-[#4B5563] mt-1">
            {status === 'Yüzer'
              ? `Cismin yaklaşık %${submergedPct} hacmi sıvı altında kalarak dengelenir.`
              : status === 'Askıda Kalır'
              ? 'Cisim ve sıvı yoğunlukları eşit olduğundan her seviyede dengede durur.'
              : 'Cismin ağırlığı kaldırma kuvvetinden büyük olduğu için tabana iner.'}
          </p>
        </div>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Cisim Yoğunluğu (d_cisim)</span>
            <span className="font-mono tabular-nums text-[#1E40AF]">
              {objectDensity.toFixed(1)} g/cm³
            </span>
          </div>
          <input
            type="range"
            min={0.2}
            max={2.4}
            step={0.1}
            value={objectDensity}
            onChange={(e) => setObjectDensity(Number(e.target.value))}
            className="atlas-slider"
          />
        </label>

        <label className="block space-y-2">
          <div className="flex justify-between text-xs font-medium text-[#374151]">
            <span>Sıvı Yoğunluğu (d_sıvı)</span>
            <span className="font-mono tabular-nums text-[#0F766E]">
              {liquidDensity.toFixed(1)} g/cm³
            </span>
          </div>
          <input
            type="range"
            min={0.6}
            max={2.0}
            step={0.1}
            value={liquidDensity}
            onChange={(e) => setLiquidDensity(Number(e.target.value))}
            className="atlas-slider"
          />
        </label>
      </div>
    </div>
  );
}
