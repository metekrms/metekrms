import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  XCircle,
} from 'lucide-react';
import { getLevelById, getSubjectById, getTopicsByGradeAndSubject, getTopicsBySubject } from '../data';
import type { Topic, UserStudyState } from '../types/curriculum';
import { LabRenderer } from './labs/LabRenderer';

interface TopicWorkspaceProps {
  topic: Topic;
  studyState: UserStudyState;
  onBack: () => void;
  onSelectTopic: (topic: Topic) => void;
  onToggleComplete: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onSaveQuizScore: (topicId: string, score: number, total: number) => void;
  onSaveNote: (topicId: string, text: string) => void;
}

type WorkspaceTab = 'lesson' | 'flashcards' | 'quiz' | 'notes';

export function TopicWorkspace({
  topic,
  studyState,
  onBack,
  onSelectTopic,
  onToggleComplete,
  onToggleBookmark,
  onSaveQuizScore,
  onSaveNote,
}: TopicWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('lesson');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [noteDraft, setNoteDraft] = useState(studyState.notes[topic.id] ?? '');
  const [noteSaved, setNoteSaved] = useState(false);

  useEffect(() => {
    setActiveTab('lesson');
    setCardIndex(0);
    setFlipped(false);
    setAnswers({});
    setQuizSubmitted(false);
    setNoteDraft(studyState.notes[topic.id] ?? '');
    setNoteSaved(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topic.id]);

  const level = getLevelById(topic.levelId);
  const subject = getSubjectById(topic.subjectId);
  const isCompleted = studyState.completedIds.includes(topic.id);
  const isBookmarked = studyState.bookmarkedIds.includes(topic.id);
  const previousScore = studyState.quizScores[topic.id];

  const sameGradeAndSubject = getTopicsByGradeAndSubject(topic.grade, topic.subjectId);
  const siblingTopics =
    sameGradeAndSubject.length > 1 ? sameGradeAndSubject : getTopicsBySubject(topic.subjectId);
  const currentIdx = siblingTopics.findIndex((t) => t.id === topic.id);
  const nextTopic =
    currentIdx >= 0 && currentIdx < siblingTopics.length - 1 ? siblingTopics[currentIdx + 1] : null;
  const prevTopic = currentIdx > 0 ? siblingTopics[currentIdx - 1] : null;

  const currentCard = topic.flashcards[cardIndex];
  const quizScore = topic.quiz.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0,
  );
  const allAnswered = topic.quiz.every((_, idx) => answers[idx] !== undefined);

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    onSaveQuizScore(topic.id, quizScore, topic.quiz.length);
  };

  const handleSaveNote = () => {
    onSaveNote(topic.id, noteDraft);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 1800);
  };

  return (
    <article className="max-w-[1160px] mx-auto px-5 sm:px-8 py-8 sm:py-10 animate-atlas-in">
      {/* Top breadcrumb & actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Müfredata Dön
          </button>
          <span className="text-[#CBD5E1]" aria-hidden="true">/</span>
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#6B7280] truncate">
            <span>{level?.title}</span>
            <span aria-hidden="true">·</span>
            <span>{subject?.name}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{topic.grade}. Sınıf</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(topic.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
              isBookmarked
                ? 'border-[#1E40AF] bg-[#1E40AF]/5 text-[#1E40AF]'
                : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#CBD5E1]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#1E40AF]' : ''}`} />
            {isBookmarked ? 'Kaydedildi' : 'Kaydet'}
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(topic.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              isCompleted
                ? 'bg-[#0F766E] text-white hover:bg-[#115E59]'
                : 'bg-[#1E40AF] text-white hover:bg-[#1E3A8A]'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            {isCompleted ? 'Tamamlandı' : 'Tamamlandı İşaretle'}
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="pt-8 pb-6 max-w-3xl">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]">
          <span>{topic.unit}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{topic.grade}. Sınıf {subject?.shortName}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{topic.durationMinutes} dk okuma ve uygulama</span>
          {previousScore && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#0F766E] font-medium tabular-nums">
                Son test: {previousScore.score}/{previousScore.total}
              </span>
            </>
          )}
        </div>
        <h1 className="font-display text-3xl sm:text-[42px] font-semibold text-[#111827] leading-[1.12] tracking-tight mt-3">
          {topic.title}
        </h1>
        <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed mt-3">
          {topic.summary}
        </p>

        {(topic.theme || (topic.skills && topic.skills.length > 0) || topic.valueFocus) && (
          <div className="mt-6 pt-5 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {topic.theme && (
              <div>
                <p className="font-mono text-[#6B7280]">Maarif Teması</p>
                <p className="text-[#111827] font-medium mt-1">{topic.theme}</p>
              </div>
            )}
            {topic.skills && topic.skills.length > 0 && (
              <div>
                <p className="font-mono text-[#6B7280]">Alan ve Kavramsal Beceriler</p>
                <p className="text-[#111827] font-medium mt-1">{topic.skills.join(' · ')}</p>
              </div>
            )}
            {topic.valueFocus && (
              <div>
                <p className="font-mono text-[#0F766E]">Erdem–Değer–Eylem</p>
                <p className="text-[#111827] font-medium mt-1">{topic.valueFocus}</p>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Underline Workspace Tabs */}
      <nav
        className="flex items-center gap-6 border-b border-[#E5E7EB] overflow-x-auto"
        aria-label="Konu bölümleri"
      >
        {(
          [
            { id: 'lesson', label: 'Konu ve Uygulama' },
            { id: 'flashcards', label: `Bilgi Kartları (${topic.flashcards.length})` },
            { id: 'quiz', label: `Kendini Dene (${topic.quiz.length})` },
            { id: 'notes', label: 'Notlarım' },
          ] as const
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'border-[#1E40AF] text-[#1E40AF]'
                  : 'border-transparent text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Tab Content */}
      <div className="pt-8">
        {activeTab === 'lesson' && (
          <div className="space-y-12">
            {/* Interactive Lab Stage */}
            <section className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-[#1E40AF] font-medium">
                  İnteraktif Çalışma Alanı
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#111827] mt-1">
                  {topic.lab.title}
                </h2>
                <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">
                  {topic.lab.instruction}
                </p>
              </div>
              <LabRenderer config={topic.lab} />
            </section>

            {/* Editorial Prose + Context */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#111827]">
                  Temel Anlatım
                </h2>
                {topic.overview.map((paragraph, i) => (
                  <p key={i} className="text-[15.5px] text-[#374151] leading-[1.75]">
                    {paragraph}
                  </p>
                ))}

                <div className="pt-4 border-t border-[#E5E7EB] space-y-2">
                  <p className="text-xs font-mono text-[#6B7280]">Günlük Hayattan Örnek</p>
                  <p className="text-[15px] text-[#111827] leading-relaxed">
                    {topic.dailyLifeExample}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB] space-y-2">
                  <p className="text-xs font-mono text-[#0F766E]">Merak Uyandıran Bilgi</p>
                  <p className="text-[15px] text-[#374151] leading-relaxed">
                    {topic.curiousFact}
                  </p>
                </div>
              </div>

              <aside className="lg:col-span-5 space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#111827]">
                  Anahtar Kavramlar
                </h3>
                <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
                  {topic.keyConcepts.map((item) => (
                    <div key={item.term} className="py-4 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="text-sm font-semibold text-[#111827]">{item.term}</h4>
                      </div>
                      <p className="text-sm text-[#4B5563] leading-relaxed">{item.definition}</p>
                      {item.formula && (
                        <p className="font-mono text-xs text-[#1E40AF] pt-1 tabular-nums">
                          {item.formula}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        )}

        {activeTab === 'flashcards' && currentCard && (
          <div className="max-w-2xl mx-auto space-y-6 py-4">
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Aktif hatırlama için kartın üzerine tıklayarak yanıtı açın.</span>
              <span className="font-mono tabular-nums">
                Kart {cardIndex + 1} / {topic.flashcards.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="w-full min-h-[260px] rounded-2xl border border-[#E5E7EB] bg-white hover:border-[#94A3B8] transition-colors p-8 sm:p-10 flex flex-col items-center justify-center text-center cursor-pointer"
            >
              <span className="font-mono text-xs text-[#6B7280] mb-4">
                {flipped ? 'Yanıt' : 'Soru'}
              </span>
              <p className="font-display text-2xl sm:text-[28px] text-[#111827] leading-snug max-w-lg">
                {flipped ? currentCard.back : currentCard.front}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF] mt-8">
                <RotateCw className="w-3.5 h-3.5" />
                {flipped ? 'Soruya Dön' : 'Yanıtı Göster'}
              </span>
            </button>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((i) => (i - 1 + topic.flashcards.length) % topic.flashcards.length);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-[#E5E7EB] bg-white text-[#111827] rounded-lg hover:bg-[#F3F4F6] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Önceki
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlipped(false);
                  setCardIndex((i) => (i + 1) % topic.flashcards.length);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-[#E5E7EB] bg-white text-[#111827] rounded-lg hover:bg-[#F3F4F6] cursor-pointer"
              >
                Sonraki
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="max-w-3xl space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E5E7EB]">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#111827]">
                  Konu Değerlendirme
                </h2>
                <p className="text-sm text-[#4B5563] mt-1">
                  Her soruyu yanıtladıktan sonra çözümlü açıklamaları inceleyebilirsiniz.
                </p>
              </div>
              {quizSubmitted && (
                <p className="font-mono text-sm font-semibold text-[#0F766E] tabular-nums">
                  Sonuç: {quizScore} / {topic.quiz.length} doğru
                </p>
              )}
            </div>

            <div className="space-y-8">
              {topic.quiz.map((q, qIdx) => {
                const chosen = answers[qIdx];
                return (
                  <div key={qIdx} className="space-y-3">
                    <p className="text-base font-semibold text-[#111827] leading-snug">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let style =
                          'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#94A3B8]';
                        if (quizSubmitted) {
                          if (isCorrect) {
                            style = 'border-[#0F766E] bg-[#0F766E]/8 text-[#0F766E] font-medium';
                          } else if (isSelected && !isCorrect) {
                            style = 'border-[#B91C1C] bg-[#B91C1C]/6 text-[#B91C1C]';
                          } else {
                            style = 'border-[#E5E7EB] bg-[#F7F8FA] text-[#6B7280]';
                          }
                        } else if (isSelected) {
                          style = 'border-[#1E40AF] bg-[#1E40AF]/6 text-[#1E40AF] font-medium';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                            className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 ${style} ${
                              quizSubmitted ? 'cursor-default' : 'cursor-pointer'
                            }`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                            {quizSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-sm text-[#374151] bg-[#F7F8FA] border border-[#E5E7EB] rounded-lg px-4 py-3 leading-relaxed">
                        <span className="font-semibold text-[#111827]">Açıklama: </span>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-[#E5E7EB]">
              {!quizSubmitted ? (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  Yanıtları Değerlendir
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="px-5 py-2.5 text-sm font-medium rounded-lg border border-[#E5E7EB] bg-white text-[#111827] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                >
                  Soruları Yeniden Çöz
                </button>
              )}
              {!quizSubmitted && !allAnswered && (
                <span className="text-xs text-[#6B7280]">
                  Değerlendirme için tüm soruları işaretleyin.
                </span>
              )}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="max-w-2xl space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#111827]">
                Kişisel Çalışma Notları
              </h2>
              <p className="text-sm text-[#4B5563] mt-1">
                Bu konuya dair aldığınız notlar tarayıcınızda güvenle saklanır.
              </p>
            </div>
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={8}
              placeholder="Önemli formüller, aklınıza takılan sorular veya kendi örnekleriniz…"
              className="w-full rounded-xl border border-[#E5E7EB] bg-white p-4 text-sm text-[#111827] leading-relaxed focus:border-[#1E40AF] focus:outline-none"
            />
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleSaveNote}
                className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors cursor-pointer"
              >
                Notu Kaydet
              </button>
              {noteSaved && (
                <span className="text-xs font-medium text-[#0F766E]">Kaydedildi</span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Sibling navigation */}
      <footer className="mt-16 pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic)}
            className="text-left p-4 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#94A3B8] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[#6B7280] tabular-nums">
              <ArrowLeft className="w-3.5 h-3.5" />
              Önceki Konu · {prevTopic.grade}. Sınıf
            </span>
            <p className="text-sm font-semibold text-[#111827] mt-1">
              {prevTopic.order !== undefined && (
                <span className="font-mono text-xs text-[#6B7280] tabular-nums mr-1.5">
                  {String(prevTopic.order).padStart(2, '0')}.
                </span>
              )}
              {prevTopic.title}
            </p>
          </button>
        ) : (
          <div />
        )}
        {nextTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(nextTopic)}
            className="text-left sm:text-right p-4 rounded-xl border border-[#E5E7EB] bg-white hover:border-[#94A3B8] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1 text-xs text-[#6B7280] sm:justify-end tabular-nums">
              Sonraki Konu · {nextTopic.grade}. Sınıf
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <p className="text-sm font-semibold text-[#111827] mt-1">
              {nextTopic.order !== undefined && (
                <span className="font-mono text-xs text-[#6B7280] tabular-nums mr-1.5">
                  {String(nextTopic.order).padStart(2, '0')}.
                </span>
              )}
              {nextTopic.title}
            </p>
          </button>
        )}
      </footer>
    </article>
  );
}
