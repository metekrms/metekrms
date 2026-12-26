import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Bookmark, Check, Search } from 'lucide-react';
import {
  ALL_TOPICS,
  FEATURED_TOPICS,
  HERO_IMAGE_PATH,
  LEVELS,
  MAARIF_THEMES,
  SUBJECTS,
  TOTAL_THEME_COUNT,
  getLevelById,
  getSubjectById,
  getTopicById,
} from './data';
import type { LevelId, Topic, UserStudyState } from './types/curriculum';
import { ImageWithFallback } from './components/ImageWithFallback';
import { MaarifThemesView } from './components/MaarifThemesView';
import { SearchModal } from './components/SearchModal';
import { TopicWorkspace } from './components/TopicWorkspace';

type PageView = 'home' | 'themes' | 'labs' | 'saved';

const STORAGE_KEY = 'mufredat_atlasi_progress_v1';

const INITIAL_STATE: UserStudyState = {
  completedIds: [],
  bookmarkedIds: [],
  quizScores: {},
  notes: {},
};

function loadState(): UserStudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);
    return {
      completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    };
  } catch {
    return INITIAL_STATE;
  }
}

export default function App() {
  const [view, setView] = useState<PageView>('home');
  const [selectedLevel, setSelectedLevel] = useState<LevelId>('ortaokul');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<number | 'all'>(5);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [studyState, setStudyState] = useState<UserStudyState>(loadState);

  const explorerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studyState));
    } catch {
      // ignore storage quota failures
    }
  }, [studyState]);

  const levelInfo = useMemo(() => getLevelById(selectedLevel)!, [selectedLevel]);

  const levelGradeEntries = useMemo(
    () =>
      MAARIF_THEMES.filter(
        (entry) =>
          entry.levelId === selectedLevel &&
          (selectedGrade === 'all' || entry.grade === selectedGrade),
      ),
    [selectedLevel, selectedGrade],
  );

  // Unique subjects that actually exist in the selected level + grade, preserving canonical MEB order
  const availableSubjects = useMemo(() => {
    const seen = new Map<string, { id: string; label: string }>();
    for (const entry of levelGradeEntries) {
      if (!seen.has(entry.subjectId)) {
        const subj = getSubjectById(entry.subjectId);
        const label =
          selectedGrade !== 'all'
            ? entry.subjectName
            : subj?.shortName ?? entry.subjectName;
        seen.set(entry.subjectId, { id: entry.subjectId, label });
      }
    }
    return Array.from(seen.values());
  }, [levelGradeEntries, selectedGrade]);

  // Grouped curriculum sections strictly ordered by grade -> subject -> unit 01..N
  const groupedSections = useMemo(() => {
    return levelGradeEntries
      .filter((entry) => selectedSubjectId === 'all' || entry.subjectId === selectedSubjectId)
      .map((entry) => ({
        id: entry.id,
        grade: entry.grade,
        subjectId: entry.subjectId,
        subjectName: entry.subjectName,
        topics: ALL_TOPICS.filter(
          (t) => t.grade === entry.grade && t.subjectId === entry.subjectId,
        ),
      }))
      .filter((section) => section.topics.length > 0);
  }, [levelGradeEntries, selectedSubjectId]);

  const activeTopic = activeTopicId ? getTopicById(activeTopicId) ?? null : null;

  const handleChooseLevel = (levelId: LevelId, shouldScroll = false) => {
    const info = getLevelById(levelId);
    setSelectedLevel(levelId);
    setSelectedGrade(info ? info.grades[0] : 'all');
    setSelectedSubjectId('all');
    setActiveTopicId(null);
    setView('home');
    if (shouldScroll) {
      setTimeout(() => {
        explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const handleOpenTopic = (topic: Topic) => {
    setSelectedLevel(topic.levelId);
    setActiveTopicId(topic.id);
  };

  const handleToggleComplete = (topicId: string) => {
    setStudyState((prev) => ({
      ...prev,
      completedIds: prev.completedIds.includes(topicId)
        ? prev.completedIds.filter((id) => id !== topicId)
        : [...prev.completedIds, topicId],
    }));
  };

  const handleToggleBookmark = (topicId: string) => {
    setStudyState((prev) => ({
      ...prev,
      bookmarkedIds: prev.bookmarkedIds.includes(topicId)
        ? prev.bookmarkedIds.filter((id) => id !== topicId)
        : [...prev.bookmarkedIds, topicId],
    }));
  };

  const handleSaveQuizScore = (topicId: string, score: number, total: number) => {
    setStudyState((prev) => ({
      ...prev,
      quizScores: { ...prev.quizScores, [topicId]: { score, total } },
    }));
  };

  const handleSaveNote = (topicId: string, text: string) => {
    setStudyState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [topicId]: text },
    }));
  };

  const savedTopics = useMemo(
    () =>
      ALL_TOPICS.filter(
        (t) =>
          studyState.bookmarkedIds.includes(t.id) ||
          Boolean(studyState.notes[t.id]?.trim()),
      ),
    [studyState.bookmarkedIds, studyState.notes],
  );

  const navigateHome = () => {
    setActiveTopicId(null);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111827]">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#F7F8FA]/95 backdrop-blur-sm border-b border-[#E5E7EB]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark only */}
          <button
            type="button"
            onClick={navigateHome}
            className="font-display text-xl font-semibold tracking-tight text-[#111827] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Müfredat Atlası
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563]">
            <button
              type="button"
              onClick={() => {
                setActiveTopicId(null);
                setView('home');
                setTimeout(() => explorerRef.current?.scrollIntoView({ behavior: 'smooth' }), 30);
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'home' && !activeTopic ? 'text-[#111827]' : ''
              }`}
            >
              Müfredat
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTopicId(null);
                setView('themes');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'themes' && !activeTopic ? 'text-[#1E40AF]' : ''
              }`}
            >
              Tema Rehberi
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTopicId(null);
                setView('labs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'labs' && !activeTopic ? 'text-[#1E40AF]' : ''
              }`}
            >
              Uygulamalar
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTopicId(null);
                setView('saved');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`hover:text-[#111827] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'saved' && !activeTopic ? 'text-[#1E40AF]' : ''
              }`}
            >
              Kaydedilenler
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              Konu Ara
            </button>
          </div>
        </div>
      </header>

      {/* Compact mobile view switcher (non-sticky to preserve mobile viewport) */}
      <nav
        className="md:hidden border-b border-[#E5E7EB] bg-white px-5 flex items-center gap-6 text-xs font-medium text-[#4B5563] overflow-x-auto"
        aria-label="Mobil gezinme"
      >
        <button
          type="button"
          onClick={navigateHome}
          className={`py-3 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
            view === 'home' && !activeTopic
              ? 'border-[#1E40AF] text-[#1E40AF]'
              : 'border-transparent'
          }`}
        >
          Müfredat
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTopicId(null);
            setView('themes');
          }}
          className={`py-3 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
            view === 'themes' && !activeTopic
              ? 'border-[#1E40AF] text-[#1E40AF]'
              : 'border-transparent'
          }`}
        >
          Tema Rehberi
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTopicId(null);
            setView('labs');
          }}
          className={`py-3 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
            view === 'labs' && !activeTopic
              ? 'border-[#1E40AF] text-[#1E40AF]'
              : 'border-transparent'
          }`}
        >
          Uygulamalar
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTopicId(null);
            setView('saved');
          }}
          className={`py-3 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
            view === 'saved' && !activeTopic
              ? 'border-[#1E40AF] text-[#1E40AF]'
              : 'border-transparent'
          }`}
        >
          Kaydedilenler
        </button>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {activeTopic ? (
          <TopicWorkspace
            topic={activeTopic}
            studyState={studyState}
            onBack={() => setActiveTopicId(null)}
            onSelectTopic={handleOpenTopic}
            onToggleComplete={handleToggleComplete}
            onToggleBookmark={handleToggleBookmark}
            onSaveQuizScore={handleSaveQuizScore}
            onSaveNote={handleSaveNote}
          />
        ) : view === 'themes' ? (
          <MaarifThemesView onSelectTopic={handleOpenTopic} initialLevel={selectedLevel} />
        ) : view === 'labs' ? (
          <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-10 animate-atlas-in">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-[#6B7280]">Görsel Modelleme ve Deneyler</p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mt-2">
                İnteraktif Uygulama Atlası
              </h1>
              <p className="text-base text-[#4B5563] mt-3 leading-relaxed">
                Matematik, fen bilimleri, tarih ve dil bilgisi konularını doğrudan manipüle ederek
                inceleyebileceğiniz tüm simülasyonlar ve çözümleme araçları.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {FEATURED_TOPICS.map((topic) => {
                const level = getLevelById(topic.levelId);
                const subject = getSubjectById(topic.subjectId);
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleOpenTopic(topic)}
                    className="text-left p-6 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#94A3B8] transition-colors flex flex-col justify-between gap-5 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                        <span>{level?.title}</span>
                        <span aria-hidden="true">·</span>
                        <span>{subject?.shortName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{topic.grade}. Sınıf</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-[#111827] leading-snug">
                        {topic.lab.title}
                      </h2>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {topic.lab.instruction}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF]">
                      Uygulamayı Aç
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ) : view === 'saved' ? (
          <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 space-y-10 animate-atlas-in">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
              <div>
                <p className="text-xs font-mono text-[#6B7280]">Kişisel Çalışma Arşivi</p>
                <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight mt-2">
                  Kaydedilenler ve İlerleme
                </h1>
              </div>
              <div className="flex items-center gap-6 text-sm text-[#4B5563] tabular-nums">
                <span>
                  Tamamlanan:{' '}
                  <strong className="text-[#111827] font-mono">
                    {studyState.completedIds.length} / {ALL_TOPICS.length}
                  </strong>
                </span>
                <span>
                  Kaydedilen:{' '}
                  <strong className="text-[#111827] font-mono">
                    {studyState.bookmarkedIds.length}
                  </strong>
                </span>
              </div>
            </div>

            {savedTopics.length === 0 ? (
              <div className="py-16 text-center bg-white rounded-2xl border border-[#E5E7EB] px-6">
                <Bookmark className="w-6 h-6 text-[#9CA3AF] mx-auto mb-3 stroke-[1.5]" />
                <h2 className="font-display text-xl font-semibold text-[#111827]">
                  Henüz kaydedilen konu yok
                </h2>
                <p className="text-sm text-[#4B5563] mt-1.5 max-w-md mx-auto">
                  Çalışırken “Kaydet” düğmesine tıkladığınız veya not aldığınız konular burada
                  listelenir.
                </p>
                <button
                  type="button"
                  onClick={navigateHome}
                  className="mt-5 px-5 py-2.5 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                >
                  Müfredata Göz At
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {savedTopics.map((topic) => {
                  const level = getLevelById(topic.levelId);
                  const subject = getSubjectById(topic.subjectId);
                  const note = studyState.notes[topic.id]?.trim();
                  const done = studyState.completedIds.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleOpenTopic(topic)}
                      className="text-left p-6 bg-white rounded-xl border border-[#E5E7EB] hover:border-[#94A3B8] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                          <span>{level?.title}</span>
                          <span aria-hidden="true">·</span>
                          <span>{subject?.shortName}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{topic.grade}. Sınıf</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#111827] leading-snug">
                          {topic.title}
                        </h3>
                        {note ? (
                          <p className="text-sm text-[#4B5563] line-clamp-2">Not: {note}</p>
                        ) : (
                          <p className="text-sm text-[#4B5563] line-clamp-2">{topic.summary}</p>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-xs pt-3 border-t border-[#F1F5F9]">
                        <span className={done ? 'text-[#0F766E] font-medium' : 'text-[#6B7280]'}>
                          {done ? 'Tamamlandı' : 'Devam Ediyor'}
                        </span>
                        <span className="text-[#1E40AF] font-medium inline-flex items-center gap-1">
                          Aç <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          /* ================= HOME / CURRICULUM ATLAS ================= */
          <div className="animate-atlas-in">
            {/* Editorial 2-Column Hero */}
            <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                  <p className="text-xs font-mono text-[#1E40AF] font-medium">
                    Türkiye Yüzyılı Maarif Modeli · 1 – 12. Sınıf
                  </p>
                  <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-semibold text-[#111827] leading-[1.08] tracking-tight">
                    Konuları ezberlemek yerine gözlemleyerek öğrenin.
                  </h1>
                  <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-xl">
                    İlkokul, ortaokul ve lise kademelerinde güncel Maarif Modeli temalarını,
                    interaktif uygulamaları, bilgi kartlarını ve çözümlü soruları tek yerde inceleyin.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                    >
                      Müfredatı Seç
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setView('themes');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-4 py-3 text-sm font-medium text-[#111827] hover:text-[#1E40AF] transition-colors cursor-pointer"
                    >
                      Tüm Temaları Gör
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white h-full min-h-[300px] lg:min-h-[410px]">
                    <ImageWithFallback
                      src={HERO_IMAGE_PATH}
                      alt="Pirinç pergel, optik prizma ve açık çalışma defteri bulunan sade çalışma masası"
                      fallbackLabel="Müfredat Atlası"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Quiet Editorial Strip below Hero */}
              <div className="mt-12 pt-8 border-t border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                    {TOTAL_THEME_COUNT}
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">1–12. sınıf MEB ünite ve tema başlığı</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                    {SUBJECTS.length}
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">İlkokul, ortaokul ve lise ders alanı</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                    {ALL_TOPICS.length}
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">İnteraktif görsel uygulama içeren konu</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-[#111827] tabular-nums">
                    {studyState.completedIds.length} / {ALL_TOPICS.length}
                  </p>
                  <p className="text-xs text-[#6B7280] mt-1">Tamamladığınız konular</p>
                </div>
              </div>
            </section>

            {/* 3 Education Levels Editorial Showcase */}
            <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 border-t border-[#E5E7EB]">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-mono text-[#6B7280]">1. Adım · Kademe Seçimi</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111827] mt-1">
                    Öğrenim Düzeyinizi Belirleyin
                  </h2>
                </div>
                <p className="text-sm text-[#4B5563] max-w-md">
                  Seçtiğiniz kademeye göre dersler, konu anlatım dili ve görsel modeller otomatik
                  güncellenir.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {LEVELS.map((lvl) => {
                  const active = selectedLevel === lvl.id;
                  const count = ALL_TOPICS.filter((t) => t.levelId === lvl.id).length;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => handleChooseLevel(lvl.id, true)}
                      className={`group text-left rounded-2xl overflow-hidden bg-white border transition-all cursor-pointer flex flex-col ${
                        active
                          ? 'border-[#1E40AF] ring-1 ring-[#1E40AF]/20'
                          : 'border-[#E5E7EB] hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF1F5]">
                        <ImageWithFallback
                          src={lvl.image}
                          alt={lvl.imageAlt}
                          fallbackLabel={lvl.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                            <span className="tabular-nums">{lvl.gradesLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{count} konu</span>
                          </div>
                          <h3 className="font-display text-2xl font-semibold text-[#111827]">
                            {lvl.title}
                          </h3>
                          <p className="text-sm text-[#4B5563] leading-relaxed">
                            {lvl.description}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                            active ? 'text-[#1E40AF]' : 'text-[#374151] group-hover:text-[#1E40AF]'
                          }`}
                        >
                          {active ? 'Seçili Kademe' : `${lvl.title} Derslerini Gör`}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Interactive 3-Step Explorer: Level -> Subject -> Topic */}
            <section
              ref={explorerRef}
              id="mufredat-secici"
              className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 scroll-mt-20 border-t border-[#E5E7EB]"
            >
              <div className="space-y-8">
                {/* Header & Level Segmented Control */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                  <div>
                    <p className="text-xs font-mono text-[#6B7280]">
                      2. ve 3. Adım · Gerçek İşleme Sırası (1. Ünite → Son Ünite)
                    </p>
                    <h2 className="font-display text-3xl font-semibold text-[#111827] mt-1">
                      {levelInfo.title} Müfredatı
                    </h2>
                    <p className="text-sm text-[#4B5563] mt-1">{levelInfo.focusLine}</p>
                  </div>

                  <div className="inline-flex items-center gap-1 p-1 bg-[#EEF1F5] rounded-lg w-fit">
                    {LEVELS.map((lvl) => {
                      const active = selectedLevel === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => handleChooseLevel(lvl.id, false)}
                          className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-white text-[#111827] shadow-xs'
                              : 'text-[#4B5563] hover:text-[#111827]'
                          }`}
                        >
                          {lvl.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grade-First & Subject Filter Rows */}
                <div className="space-y-4 pb-6 border-b border-[#E5E7EB]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#6B7280] mr-2">Sınıf:</span>
                    {levelInfo.grades.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => {
                          setSelectedGrade(g);
                          setSelectedSubjectId('all');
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
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGrade('all');
                        setSelectedSubjectId('all');
                      }}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                        selectedGrade === 'all'
                          ? 'border-[#111827] bg-[#111827] text-white'
                          : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#94A3B8]'
                      }`}
                    >
                      Tümü ({levelInfo.gradesLabel})
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#6B7280] mr-2">Ders:</span>
                    <button
                      type="button"
                      onClick={() => setSelectedSubjectId('all')}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                        selectedSubjectId === 'all'
                          ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                          : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#94A3B8]'
                      }`}
                    >
                      Tüm Dersler ({availableSubjects.length})
                    </button>
                    {availableSubjects.map((subj) => {
                      const active = selectedSubjectId === subj.id;
                      return (
                        <button
                          key={subj.id}
                          type="button"
                          onClick={() => setSelectedSubjectId(subj.id)}
                          className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'border-[#1E40AF] bg-[#1E40AF] text-white'
                              : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#94A3B8]'
                          }`}
                        >
                          {subj.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Grade & Subject Grouped Curriculum Sections (01 → N in exact MEB order) */}
                <div className="space-y-12">
                  {groupedSections.map((section) => (
                    <div key={section.id} className="space-y-5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
                        <h3 className="font-display text-2xl font-semibold text-[#111827]">
                          {section.grade}. Sınıf · {section.subjectName}
                        </h3>
                        <span className="font-mono text-xs text-[#6B7280] tabular-nums">
                          {section.topics.length} ünite · 01 → {String(section.topics.length).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {section.topics.map((topic) => {
                          const done = studyState.completedIds.includes(topic.id);
                          const saved = studyState.bookmarkedIds.includes(topic.id);
                          return (
                            <article
                              key={topic.id}
                              className="group bg-white rounded-xl border border-[#E5E7EB] hover:border-[#94A3B8] transition-colors flex flex-col justify-between p-6 gap-5"
                            >
                              <div className="space-y-2.5">
                                <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                                  <div className="flex items-center gap-1.5 min-w-0 truncate">
                                    <span className="font-mono tabular-nums">
                                      {topic.order !== undefined
                                        ? `${String(topic.order).padStart(2, '0')}. Ünite`
                                        : topic.unit}
                                    </span>
                                    <span aria-hidden="true">·</span>
                                    <span className="tabular-nums">{topic.durationMinutes} dk</span>
                                  </div>
                                  {done && (
                                    <span className="inline-flex items-center gap-1 text-[#0F766E] font-medium shrink-0">
                                      <Check className="w-3.5 h-3.5" />
                                      Bitti
                                    </span>
                                  )}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleOpenTopic(topic)}
                                  className="text-left block w-full cursor-pointer"
                                >
                                  <h4 className="font-display text-xl font-semibold text-[#111827] leading-snug group-hover:text-[#1E40AF] transition-colors">
                                    {topic.title}
                                  </h4>
                                </button>

                                <p className="text-sm text-[#4B5563] leading-relaxed">
                                  {topic.summary}
                                </p>
                              </div>

                              <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9]">
                                <button
                                  type="button"
                                  onClick={() => handleOpenTopic(topic)}
                                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF] hover:text-[#1E3A8A] cursor-pointer"
                                >
                                  Konuyu İncele
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleBookmark(topic.id)}
                                  aria-label={saved ? 'Kaydı kaldır' : 'Konuyu kaydet'}
                                  className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                                    saved
                                      ? 'text-[#1E40AF] bg-[#1E40AF]/8'
                                      : 'text-[#9CA3AF] hover:text-[#111827]'
                                  }`}
                                >
                                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-[#1E40AF]' : ''}`} />
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5E7EB] bg-white mt-12">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div className="space-y-1">
            <p className="font-display text-sm font-semibold text-[#111827]">Müfredat Atlası</p>
            <p>İlkokul, ortaokul ve lise düzeyinde Türk müfredatına uyumlu çalışma platformu.</p>
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleChooseLevel('ilkokul', true)}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              İlkokul
            </button>
            <button
              type="button"
              onClick={() => handleChooseLevel('ortaokul', true)}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              Ortaokul
            </button>
            <button
              type="button"
              onClick={() => handleChooseLevel('lise', true)}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              Lise
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTopicId(null);
                setView('labs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#111827] transition-colors cursor-pointer"
            >
              Uygulamalar
            </button>
          </div>
        </div>
      </footer>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTopic={handleOpenTopic}
      />
    </div>
  );
}
