import { HERO_IMAGE_PATH, LEVELS, SUBJECTS } from './levels';
import { HIGH_TOPICS } from './topics_high';
import { MAARIF_EXTRA_TOPICS } from './topics_maarif_extra';
import { MAARIF_THEMES as RAW_MAARIF_THEMES } from './maarif_themes';
import { MAARIF_THEMES_EXTRA } from './maarif_themes_extra';
import { buildMissingTopicsFromCatalog } from './meb_catalog_builder';
import { PRIMARY_MIDDLE_TOPICS } from './topics_primary_middle';
import type { LevelId, MaarifThemeEntry, Subject, Topic } from '../types/curriculum';

export { HERO_IMAGE_PATH, LEVELS, SUBJECTS };

// Hand-crafted flagship lessons with bespoke simulations & rich domain quizzes
export const FEATURED_TOPICS: Topic[] = [
  ...PRIMARY_MIDDLE_TOPICS,
  ...HIGH_TOPICS,
  ...MAARIF_EXTRA_TOPICS,
];

const LEVEL_RANK: Record<LevelId, number> = { ilkokul: 0, ortaokul: 1, lise: 2 };
const SUBJECT_RANK = new Map<string, number>(SUBJECTS.map((s, idx) => [s.id, idx]));

function compareThemeEntries(a: MaarifThemeEntry, b: MaarifThemeEntry): number {
  if (a.levelId !== b.levelId) return LEVEL_RANK[a.levelId] - LEVEL_RANK[b.levelId];
  if (a.grade !== b.grade) return a.grade - b.grade;
  const sA = SUBJECT_RANK.get(a.subjectId) ?? 99;
  const sB = SUBJECT_RANK.get(b.subjectId) ?? 99;
  if (sA !== sB) return sA - sB;
  return a.subjectName.localeCompare(b.subjectName, 'tr-TR');
}

const existingTopicsById = new Map<string, Topic>(FEATURED_TOPICS.map((t) => [t.id, t]));
const SORTED_RAW_THEMES = [...RAW_MAARIF_THEMES, ...MAARIF_THEMES_EXTRA]
  .map((entry) => ({
    ...entry,
    themes: [...entry.themes].sort((a, b) => a.order - b.order),
  }))
  .sort(compareThemeEntries);

const { topics: GENERATED_MEB_TOPICS, enrichedEntries } = buildMissingTopicsFromCatalog(
  SORTED_RAW_THEMES,
  existingTopicsById,
);

export const MAARIF_THEMES = enrichedEntries;

// Map every topicId to its true MEB unit sequence within its own (grade, subjectId)
const exactOrderMap = new Map<string, number>();
for (const entry of MAARIF_THEMES) {
  for (const th of entry.themes) {
    if (th.linkedTopicId) {
      exactOrderMap.set(`${entry.grade}:${entry.subjectId}:${th.linkedTopicId}`, th.order);
    }
  }
}

function parseLeadingUnitOrder(unit: string): number {
  const match = unit.match(/^\s*(\d+)/);
  return match ? Number(match[1]) : 99;
}

const combinedTopics: Topic[] = [...FEATURED_TOPICS, ...GENERATED_MEB_TOPICS].map((topic) => {
  const exactOrder = exactOrderMap.get(`${topic.grade}:${topic.subjectId}:${topic.id}`);
  const order = exactOrder ?? parseLeadingUnitOrder(topic.unit);
  return { ...topic, order };
});

// Strict MEB annual teaching sequence: İlkokul (1→4) → Ortaokul (5→8) → Lise (9→12) → Ders → 1. Ünite → Son Ünite
export const ALL_TOPICS: Topic[] = combinedTopics.sort((a, b) => {
  if (a.levelId !== b.levelId) return LEVEL_RANK[a.levelId] - LEVEL_RANK[b.levelId];
  if (a.grade !== b.grade) return a.grade - b.grade;
  const sA = SUBJECT_RANK.get(a.subjectId) ?? 99;
  const sB = SUBJECT_RANK.get(b.subjectId) ?? 99;
  if (sA !== sB) return sA - sB;
  const oA = a.order ?? 99;
  const oB = b.order ?? 99;
  if (oA !== oB) return oA - oB;
  return a.title.localeCompare(b.title, 'tr-TR');
});

export const TOTAL_THEME_COUNT = MAARIF_THEMES.reduce((acc, e) => acc + e.themes.length, 0);

export function getSubjectsByLevel(levelId: LevelId): Subject[] {
  return SUBJECTS.filter((s) => s.levelId === levelId);
}

export function getTopicsBySubject(subjectId: string): Topic[] {
  return ALL_TOPICS.filter((t) => t.subjectId === subjectId);
}

export function getTopicsByGradeAndSubject(grade: number, subjectId: string): Topic[] {
  return ALL_TOPICS.filter((t) => t.grade === grade && t.subjectId === subjectId);
}

export function getTopicsByLevel(levelId: LevelId): Topic[] {
  return ALL_TOPICS.filter((t) => t.levelId === levelId);
}

export function getThemesByLevel(levelId: LevelId) {
  return MAARIF_THEMES.filter((entry) => entry.levelId === levelId);
}

export function getSubjectById(subjectId: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === subjectId);
}

export function getLevelById(levelId: LevelId) {
  return LEVELS.find((l) => l.id === levelId);
}

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function searchTopics(query: string): Topic[] {
  const q = query.trim().toLocaleLowerCase('tr-TR');
  if (!q) return ALL_TOPICS.slice(0, 30);
  return ALL_TOPICS.filter((topic) => {
    const subject = getSubjectById(topic.subjectId);
    const haystack = [
      topic.title,
      topic.summary,
      topic.unit,
      topic.theme ?? '',
      ...(topic.skills ?? []),
      topic.valueFocus ?? '',
      `${topic.grade}. sınıf`,
      subject?.name ?? '',
      topic.levelId,
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');
    return haystack.includes(q);
  }).slice(0, 40);
}
