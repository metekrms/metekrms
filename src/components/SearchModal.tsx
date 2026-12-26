import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { getLevelById, getSubjectById, searchTopics } from '../data';
import type { Topic } from '../types/curriculum';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (topic: Topic) => void;
}

export function SearchModal({ isOpen, onClose, onSelectTopic }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('keydown', onKey);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = searchTopics(query);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111827]/45 backdrop-blur-[2px] px-4 pt-[10vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Müfredat konu arama"
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-[#E5E7EB] shadow-xl overflow-hidden animate-atlas-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E5E7EB]">
          <Search className="w-4 h-4 text-[#6B7280] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kademe, ders, sınıf veya konu arayın (ör. Parabol, Hücre, 8. sınıf)…"
            className="w-full bg-transparent text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Aramayı kapat"
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto divide-y divide-[#F1F5F9]">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-[#111827]">Eşleşen konu bulunamadı.</p>
              <p className="text-xs text-[#6B7280] mt-1">
                Farklı bir anahtar kelime veya ders adı deneyin.
              </p>
            </div>
          ) : (
            results.map((topic) => {
              const level = getLevelById(topic.levelId);
              const subject = getSubjectById(topic.subjectId);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => {
                    onSelectTopic(topic);
                    onClose();
                  }}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F7F8FA] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                      <span>{level?.title}</span>
                      <span aria-hidden="true">·</span>
                      <span>{subject?.shortName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{topic.grade}. Sınıf</span>
                    </div>
                    <p className="text-sm font-semibold text-[#111827] mt-0.5 truncate">
                      {topic.title}
                    </p>
                    <p className="text-xs text-[#4B5563] mt-0.5 truncate">{topic.summary}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
