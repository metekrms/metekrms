import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LEVELS, MAARIF_THEMES, TOTAL_THEME_COUNT, getTopicById } from '../data';
import type { LevelId, Topic } from '../types/curriculum';

interface MaarifThemesViewProps {
  onSelectTopic: (topic: Topic) => void;
  initialLevel?: LevelId;
}

export function MaarifThemesView({
  onSelectTopic,
  initialLevel = 'ilkokul',
}: MaarifThemesViewProps) {
  const [level, setLevel] = useState<LevelId>(initialLevel);
  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  const currentLevel = LEVELS.find((l) => l.id === level)!;

  const levelEntries = useMemo(
    () => MAARIF_THEMES.filter((item) => item.levelId === level),
    [level],
  );

  const gradeFilteredEntries = useMemo(() => {
    if (selectedGrade === 'all') return levelEntries;
    return levelEntries.filter((e) => e.grade === selectedGrade);
  }, [levelEntries, selectedGrade]);

  const subjectNames = useMemo(
    () => Array.from(new Set(gradeFilteredEntries.map((item) => item.subjectName))),
    [gradeFilteredEntries],
  );

  const filteredEntries = useMemo(() => {
    if (selectedSubject === 'all') return gradeFilteredEntries;
    return gradeFilteredEntries.filter((e) => e.subjectName === selectedSubject);
  }, [gradeFilteredEntries, selectedSubject]);

  const visibleThemesCount = filteredEntries.reduce((acc, e) => acc + e.themes.length, 0);

  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-8 animate-atlas-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E7EB]">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-mono text-[#1E40AF] font-medium tabular-nums">
            1 – 12. Sınıf · Toplam {TOTAL_THEME_COUNT} MEB Ders Ünitesi ve Teması
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
            Tüm Tema, Öğrenme Alanı ve Üniteler
          </h1>
          <p className="text-base text-[#4B5563] leading-relaxed">
            MEB ders kitapları ve Türkiye Yüzyılı Maarif Modeli’ndeki her sınıf, ders ve üniteye
            tıklayarak konu özeti, interaktif uygulama, bilgi kartı ve testini doğrudan açabilirsiniz.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#EEF1F5] rounded-lg w-fit shrink-0">
          {LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setLevel(lvl.id);
                setSelectedGrade('all');
                setSelectedSubject('all');
              }}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                level === lvl.id
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#111827]'
              }`}
            >
              {lvl.title}
            </button>
          ))}
        </div>
      </div>

      {/* Grade & Subject Filters */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#6B7280] mr-1">Sınıf:</span>
          <button
            type="button"
            onClick={() => {
              setSelectedGrade('all');
              setSelectedSubject('all');
            }}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
              selectedGrade === 'all'
                ? 'border-[#111827] bg-[#111827] text-white'
                : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#94A3B8]'
            }`}
          >
            {currentLevel.gradesLabel}
          </button>
          {currentLevel.grades.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setSelectedGrade(g);
                setSelectedSubject('all');
              }}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md border tabular-nums transition-colors whitespace-nowrap cursor-pointer ${
                selectedGrade === g
                  ? 'border-[#111827] bg-[#111827] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#94A3B8]'
              }`}
            >
              {g}. Sınıf
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#6B7280] mr-1">Ders:</span>
          <button
            type="button"
            onClick={() => setSelectedSubject('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
              selectedSubject === 'all'
                ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#94A3B8]'
            }`}
          >
            Tümü ({visibleThemesCount} konu)
          </button>
          {subjectNames.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setSelectedSubject(name)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                selectedSubject === name
                  ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                  : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#94A3B8]'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {/* Complete Theme Directory Grid — EVERY row opens a working lesson */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredEntries.map((entry) => (
          <section
            key={entry.id}
            className="bg-white rounded-2xl border border-[#E5E7EB] p-6 space-y-4"
          >
            <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-[#E5E7EB]">
              <h2 className="font-display text-2xl font-semibold text-[#111827]">
                {entry.subjectName}
              </h2>
              <span className="font-mono text-xs text-[#6B7280] tabular-nums shrink-0">
                {entry.grade}. Sınıf · {entry.themes.length} ünite
              </span>
            </div>

            <ol className="divide-y divide-[#F1F5F9]">
              {entry.themes.map((item) => {
                const linkedTopic = item.linkedTopicId ? getTopicById(item.linkedTopicId) : undefined;
                return (
                  <li key={item.order + item.title}>
                    <button
                      type="button"
                      disabled={!linkedTopic}
                      onClick={() => linkedTopic && onSelectTopic(linkedTopic)}
                      className="w-full py-3.5 px-2 -mx-2 rounded-lg text-left flex items-start justify-between gap-4 hover:bg-[#F7F8FA] transition-colors cursor-pointer disabled:cursor-default"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#111827]">
                          <span className="font-mono text-xs text-[#6B7280] tabular-nums mr-2">
                            {String(item.order).padStart(2, '0')}.
                          </span>
                          {item.title}
                        </p>
                        <p className="text-xs text-[#4B5563] mt-1 leading-relaxed pl-7">
                          {item.focus}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF] whitespace-nowrap shrink-0 mt-0.5">
                        Dersi Aç
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </section>
  );
}
