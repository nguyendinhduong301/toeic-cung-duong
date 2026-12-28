"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ThemeId } from "@/lib/themes";
import type { VoiceAccent } from "@/lib/speech";
import type { SrsCardState, SrsRating } from "@/lib/srs";
import { createInitialSrsCard, reviewSrsCard } from "@/lib/srs";
import { todayISO, uid } from "@/lib/utils";
import type { ToeicPart } from "@/data/toeic-questions";

export type UserRole = "user" | "admin" | "super_admin";

export interface LocalAccount {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: UserRole;
  avatarDataUrl?: string;
  createdAt: string;
}

export interface OnboardingProfile {
  completed: boolean;
  learnerName: string;
  currentLevel: "beginner" | "elementary" | "intermediate" | "upper" | "advanced";
  currentScore?: number;
  targetScore: number;
  examDate?: string;
  dailyMinutes: number;
  weakestSkill: "Listening" | "Reading" | "Vocabulary" | "Grammar" | "Dictation";
  purpose: string;
  assignedTrackId: string;
}

export interface CustomVocabItem {
  id: string;
  word: string;
  pos: string;
  ukIpa: string;
  meaning: string;
  example: string;
  translation: string;
  wordFamily: string[];
  collocations: string[];
  synonyms: string[];
  antonyms: string[];
  topic: string;
  setName: string;
  note: string;
  favorite: boolean;
  createdAt: string;
  source: string;
}

export interface DictationAttemptRecord {
  id: string;
  lessonId: string;
  sentenceId: string;
  accuracy: number;
  listens: number;
  attempts: number;
  durationSec: number;
  userInput: string;
  isPerfect: boolean;
  date: string;
}

export interface MistakeRecord {
  id: string;
  questionId: string;
  part: ToeicPart | 0; // 0 for dictation
  category:
    | "Sai từ vựng"
    | "Sai ngữ pháp"
    | "Sai ngữ cảnh"
    | "Nghe nhầm"
    | "Sai chính tả"
    | "Không nhận ra từ đồng nghĩa"
    | "Mắc bẫy đáp án"
    | "Thiếu thời gian"
    | "Đọc không kỹ";
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  note: string;
  understood: boolean;
  occurrences: number;
  lastSeen: string;
}

export interface TestAttemptRecord {
  id: string;
  title: string;
  kind: "mini" | "full" | "placement";
  date: string;
  durationSec: number;
  listeningCorrect: number;
  listeningTotal: number;
  readingCorrect: number;
  readingTotal: number;
  partBreakdown: Record<string, { correct: number; total: number }>;
  estimatedTotal: number;
}

export interface AiChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider: string;
  createdAt: string;
}

export interface AiConversation {
  id: string;
  title: string;
  messages: AiChatMessage[];
  updatedAt: string;
}

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  createdAt: string;
}

export interface StudyReport {
  id: string;
  targetType: string;
  targetId: string;
  reason: string;
  status: "open" | "resolved";
  createdAt: string;
}

export interface XpTransaction {
  id: string;
  key: string; // anti-duplicate key
  amount: number;
  reason: string;
  date: string;
}

export interface UserSettings {
  theme: ThemeId;
  darkMode: boolean;
  fontSize: number; // 14..22
  preferredAccent: VoiceAccent;
  autoPlayNextSentence: boolean;
  dailyReviewGoal: 10 | 20 | 30 | 50;
  soundEffects: boolean;
  reduceMotion: boolean;
  language: "vi" | "en";
}

export interface AppState {
  // Auth (Local Experience Mode + mirrors Supabase session when configured)
  accounts: LocalAccount[];
  currentUserId: string | null;
  authMode: "local" | "supabase";

  // Settings & Onboarding
  settings: UserSettings;
  onboarding: OnboardingProfile;

  // Progress & Gamification (ALL REAL)
  xp: number;
  xpTransactions: XpTransaction[];
  activeDates: string[];
  studySecondsByDate: Record<string, number>;
  questionsAnsweredByDate: Record<string, { correct: number; total: number }>;
  listeningStats: { correct: number; total: number };
  readingStats: { correct: number; total: number };
  partStats: Record<string, { correct: number; total: number }>;
  completedGrammarIds: string[];
  completedRoadmapTaskIds: string[];
  dailyChallengeClaimedDates: string[];
  pomodoroSessions: number;
  pomodoroMinutes: number;
  unlockedAchievementIds: string[];

  // Vocabulary & SRS
  savedVocabIds: string[]; // IDs from VOCABULARY_BANK
  srsCards: Record<string, SrsCardState>;
  customVocab: CustomVocabItem[];
  customSets: string[];

  // Dictation
  dictationAttempts: DictationAttemptRecord[];
  lastDictationLessonId: string | null;

  // Tests & Mistakes
  testAttempts: TestAttemptRecord[];
  mistakes: MistakeRecord[];

  // Study Space
  todos: TodoItem[];
  studyBackgroundId: string;

  // AI Tutor
  aiConversations: AiConversation[];
  activeConversationId: string | null;

  // Content Reports (Admin)
  contentReports: StudyReport[];
  adminCustomWords: CustomVocabItem[];

  // Actions
  registerLocal: (name: string, email: string, password: string, role?: UserRole) => { ok: boolean; error?: string };
  loginLocal: (email: string, password: string) => { ok: boolean; error?: string };
  logoutLocal: () => void;
  updateProfile: (patch: Partial<Pick<LocalAccount, "name" | "avatarDataUrl" | "role">>) => void;
  updatePasswordLocal: (newPassword: string) => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
  updateOnboarding: (patch: Partial<OnboardingProfile>) => void;

  // Gamification & tracking
  awardXp: (key: string, amount: number, reason: string) => boolean;
  recordStudySeconds: (seconds: number) => void;
  recordQuestionAnswer: (part: ToeicPart, isCorrect: boolean) => void;
  recordPomodoroComplete: (minutes: number) => void;
  claimDailyChallenge: (date: string) => boolean;
  toggleGrammarComplete: (grammarId: string) => void;
  toggleRoadmapTask: (taskId: string) => void;

  // Vocab & SRS
  toggleSaveVocab: (wordId: string) => void;
  reviewWord: (wordId: string, rating: SrsRating) => void;
  addCustomVocab: (item: Omit<CustomVocabItem, "id" | "createdAt">) => { ok: boolean; error?: string };
  updateCustomVocab: (id: string, patch: Partial<CustomVocabItem>) => void;
  deleteCustomVocab: (id: string) => void;
  addCustomSet: (name: string) => void;

  // Dictation
  recordDictationAttempt: (rec: Omit<DictationAttemptRecord, "id" | "date">) => void;

  // Tests & Mistakes
  recordTestAttempt: (rec: Omit<TestAttemptRecord, "id" | "date">) => void;
  logMistake: (rec: Omit<MistakeRecord, "id" | "occurrences" | "lastSeen" | "understood" | "note">) => void;
  updateMistake: (id: string, patch: Partial<MistakeRecord>) => void;
  deleteMistake: (id: string) => void;

  // Study Space Todos
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  setStudyBackground: (id: string) => void;

  // AI Conversations
  createAiConversation: (title?: string) => string;
  renameAiConversation: (id: string, title: string) => void;
  deleteAiConversation: (id: string) => void;
  setActiveConversation: (id: string | null) => void;
  appendAiMessage: (conversationId: string, msg: Omit<AiChatMessage, "id" | "createdAt">) => void;

  // Admin & reports
  addContentReport: (targetType: string, targetId: string, reason: string) => void;
  resolveContentReport: (id: string) => void;
  setAccountRole: (accountId: string, role: UserRole) => void;
  addAdminWord: (item: Omit<CustomVocabItem, "id" | "createdAt">) => void;
  deleteAdminWord: (id: string) => void;

  // Reset
  resetAllLocalData: () => void;
}

function simpleHash(input: string): string {
  // Lightweight deterministic hash solely for local-mode demo accounts (real Auth uses Supabase)
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `loc_${(h >>> 0).toString(16)}`;
}

const DEFAULT_SETTINGS: UserSettings = {
  theme: "lavender",
  darkMode: false,
  fontSize: 16,
  preferredAccent: "en-GB",
  autoPlayNextSentence: true,
  dailyReviewGoal: 20,
  soundEffects: true,
  reduceMotion: false,
  language: "vi",
};

const DEFAULT_ONBOARDING: OnboardingProfile = {
  completed: false,
  learnerName: "Bạn học viên",
  currentLevel: "elementary",
  targetScore: 650,
  dailyMinutes: 45,
  weakestSkill: "Dictation",
  purpose: "Ra trường / đi làm",
  assignedTrackId: "500-650",
};

const INITIAL_DATA = {
  accounts: [] as LocalAccount[],
  currentUserId: null as string | null,
  authMode: "local" as const,
  settings: DEFAULT_SETTINGS,
  onboarding: DEFAULT_ONBOARDING,
  xp: 0,
  xpTransactions: [] as XpTransaction[],
  activeDates: [] as string[],
  studySecondsByDate: {} as Record<string, number>,
  questionsAnsweredByDate: {} as Record<string, { correct: number; total: number }>,
  listeningStats: { correct: 0, total: 0 },
  readingStats: { correct: 0, total: 0 },
  partStats: {} as Record<string, { correct: number; total: number }>,
  completedGrammarIds: [] as string[],
  completedRoadmapTaskIds: [] as string[],
  dailyChallengeClaimedDates: [] as string[],
  pomodoroSessions: 0,
  pomodoroMinutes: 0,
  unlockedAchievementIds: [] as string[],
  savedVocabIds: [] as string[],
  srsCards: {} as Record<string, SrsCardState>,
  customVocab: [] as CustomVocabItem[],
  customSets: ["Mặc định", "Từ hay nhầm", "Nghe chép chính tả"],
  dictationAttempts: [] as DictationAttemptRecord[],
  lastDictationLessonId: null as string | null,
  testAttempts: [] as TestAttemptRecord[],
  mistakes: [] as MistakeRecord[],
  todos: [
    { id: "todo-init-1", text: "Học 15 từ vựng TOEIC cùng Dương", done: false, createdAt: todayISO() },
    { id: "todo-init-2", text: "Nghe chép chính tả 1 bài ngắn", done: false, createdAt: todayISO() },
  ] as TodoItem[],
  studyBackgroundId: "cozy-room",
  aiConversations: [] as AiConversation[],
  activeConversationId: null as string | null,
  contentReports: [] as StudyReport[],
  adminCustomWords: [] as CustomVocabItem[],
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...INITIAL_DATA,

      registerLocal: (name, email, password, role = "user") => {
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail || !password || password.length < 6) {
          return { ok: false, error: "Vui lòng nhập email hợp lệ và mật khẩu tối thiểu 6 ký tự." };
        }
        const exists = get().accounts.some((a) => a.email === cleanEmail);
        if (exists) {
          return { ok: false, error: "Email này đã tồn tại trên thiết bị." };
        }
        const account: LocalAccount = {
          id: uid("usr"),
          name: name.trim() || "Học viên Dương",
          email: cleanEmail,
          passwordHash: simpleHash(password),
          role,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          accounts: [...s.accounts, account],
          currentUserId: account.id,
          onboarding: { ...s.onboarding, learnerName: account.name },
        }));
        return { ok: true };
      },

      loginLocal: (email, password) => {
        const cleanEmail = email.trim().toLowerCase();
        const found = get().accounts.find((a) => a.email === cleanEmail);
        if (!found || found.passwordHash !== simpleHash(password)) {
          return { ok: false, error: "Email hoặc mật khẩu không chính xác." };
        }
        set({ currentUserId: found.id });
        return { ok: true };
      },

      logoutLocal: () => set({ currentUserId: null }),

      updateProfile: (patch) =>
        set((s) => {
          if (!s.currentUserId) {
            return {
              onboarding: patch.name
                ? { ...s.onboarding, learnerName: patch.name }
                : s.onboarding,
            };
          }
          return {
            accounts: s.accounts.map((a) =>
              a.id === s.currentUserId ? { ...a, ...patch } : a
            ),
            onboarding: patch.name
              ? { ...s.onboarding, learnerName: patch.name }
              : s.onboarding,
          };
        }),

      updatePasswordLocal: (newPassword) =>
        set((s) => ({
          accounts: s.accounts.map((a) =>
            a.id === s.currentUserId
              ? { ...a, passwordHash: simpleHash(newPassword) }
              : a
          ),
        })),

      updateSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),

      updateOnboarding: (patch) =>
        set((s) => ({ onboarding: { ...s.onboarding, ...patch } })),

      awardXp: (key, amount, reason) => {
        if (get().xpTransactions.some((t) => t.key === key)) return false;
        const today = todayISO();
        set((s) => ({
          xp: s.xp + amount,
          xpTransactions: [
            { id: uid("xp"), key, amount, reason, date: today },
            ...s.xpTransactions.slice(0, 199),
          ],
          activeDates: s.activeDates.includes(today)
            ? s.activeDates
            : [...s.activeDates, today],
        }));
        return true;
      },

      recordStudySeconds: (seconds) => {
        if (seconds <= 0) return;
        const today = todayISO();
        set((s) => ({
          studySecondsByDate: {
            ...s.studySecondsByDate,
            [today]: (s.studySecondsByDate[today] ?? 0) + Math.round(seconds),
          },
          activeDates: s.activeDates.includes(today)
            ? s.activeDates
            : [...s.activeDates, today],
        }));
      },

      recordQuestionAnswer: (part, isCorrect) => {
        const today = todayISO();
        const isListening = part <= 4;
        set((s) => {
          const prevDay = s.questionsAnsweredByDate[today] ?? { correct: 0, total: 0 };
          const prevPart = s.partStats[String(part)] ?? { correct: 0, total: 0 };
          return {
            questionsAnsweredByDate: {
              ...s.questionsAnsweredByDate,
              [today]: {
                correct: prevDay.correct + (isCorrect ? 1 : 0),
                total: prevDay.total + 1,
              },
            },
            listeningStats: isListening
              ? {
                  correct: s.listeningStats.correct + (isCorrect ? 1 : 0),
                  total: s.listeningStats.total + 1,
                }
              : s.listeningStats,
            readingStats: !isListening
              ? {
                  correct: s.readingStats.correct + (isCorrect ? 1 : 0),
                  total: s.readingStats.total + 1,
                }
              : s.readingStats,
            partStats: {
              ...s.partStats,
              [String(part)]: {
                correct: prevPart.correct + (isCorrect ? 1 : 0),
                total: prevPart.total + 1,
              },
            },
            activeDates: s.activeDates.includes(today)
              ? s.activeDates
              : [...s.activeDates, today],
          };
        });
      },

      recordPomodoroComplete: (minutes) => {
        const today = todayISO();
        set((s) => ({
          pomodoroSessions: s.pomodoroSessions + 1,
          pomodoroMinutes: s.pomodoroMinutes + minutes,
          studySecondsByDate: {
            ...s.studySecondsByDate,
            [today]: (s.studySecondsByDate[today] ?? 0) + minutes * 60,
          },
          activeDates: s.activeDates.includes(today)
            ? s.activeDates
            : [...s.activeDates, today],
        }));
        get().awardXp(uid("pomo"), 25, `Hoàn thành phiên Pomodoro ${minutes} phút`);
      },

      claimDailyChallenge: (date) => {
        if (get().dailyChallengeClaimedDates.includes(date)) return false;
        set((s) => ({
          dailyChallengeClaimedDates: [...s.dailyChallengeClaimedDates, date],
        }));
        get().awardXp(`daily_${date}`, 100, "Hoàn thành Thử thách mỗi ngày");
        return true;
      },

      toggleGrammarComplete: (grammarId) =>
        set((s) => {
          const exists = s.completedGrammarIds.includes(grammarId);
          return {
            completedGrammarIds: exists
              ? s.completedGrammarIds.filter((id) => id !== grammarId)
              : [...s.completedGrammarIds, grammarId],
          };
        }),

      toggleRoadmapTask: (taskId) =>
        set((s) => {
          const exists = s.completedRoadmapTaskIds.includes(taskId);
          return {
            completedRoadmapTaskIds: exists
              ? s.completedRoadmapTaskIds.filter((id) => id !== taskId)
              : [...s.completedRoadmapTaskIds, taskId],
          };
        }),

      toggleSaveVocab: (wordId) =>
        set((s) => {
          const exists = s.savedVocabIds.includes(wordId);
          const today = todayISO();
          const nextSaved = exists
            ? s.savedVocabIds.filter((id) => id !== wordId)
            : [...s.savedVocabIds, wordId];
          const nextSrs = { ...s.srsCards };
          if (!exists && !nextSrs[wordId]) {
            nextSrs[wordId] = createInitialSrsCard(wordId, today);
          }
          return {
            savedVocabIds: nextSaved,
            srsCards: nextSrs,
            activeDates: !exists && !s.activeDates.includes(today)
              ? [...s.activeDates, today]
              : s.activeDates,
          };
        }),

      reviewWord: (wordId, rating) => {
        const today = todayISO();
        set((s) => {
          const existing = s.srsCards[wordId] ?? createInitialSrsCard(wordId, today);
          const updated = reviewSrsCard(existing, rating, today);
          return {
            srsCards: { ...s.srsCards, [wordId]: updated },
            savedVocabIds: s.savedVocabIds.includes(wordId)
              ? s.savedVocabIds
              : [...s.savedVocabIds, wordId],
            activeDates: s.activeDates.includes(today)
              ? s.activeDates
              : [...s.activeDates, today],
          };
        });
        get().awardXp(`srs_${wordId}_${today}`, rating >= 4 ? 10 : 5, "Ôn tập từ vựng SRS");
      },

      addCustomVocab: (item) => {
        const cleanWord = item.word.trim().toLowerCase();
        const duplicate = get().customVocab.some(
          (w) => w.word.toLowerCase() === cleanWord && w.setName === item.setName
        );
        if (duplicate) {
          return { ok: false, error: `Từ "${item.word}" đã tồn tại trong bộ "${item.setName}".` };
        }
        const entry: CustomVocabItem = {
          ...item,
          id: uid("cv"),
          createdAt: todayISO(),
        };
        set((s) => ({
          customVocab: [entry, ...s.customVocab],
          customSets: s.customSets.includes(item.setName)
            ? s.customSets
            : [...s.customSets, item.setName],
        }));
        get().awardXp(`vocab_add_${entry.id}`, 8, `Lưu từ mới "${entry.word}"`);
        return { ok: true };
      },

      updateCustomVocab: (id, patch) =>
        set((s) => ({
          customVocab: s.customVocab.map((w) => (w.id === id ? { ...w, ...patch } : w)),
        })),

      deleteCustomVocab: (id) =>
        set((s) => ({
          customVocab: s.customVocab.filter((w) => w.id !== id),
        })),

      addCustomSet: (name) => {
        const clean = name.trim();
        if (!clean || get().customSets.includes(clean)) return;
        set((s) => ({ customSets: [...s.customSets, clean] }));
      },

      recordDictationAttempt: (rec) => {
        const today = todayISO();
        const attempt: DictationAttemptRecord = { ...rec, id: uid("da"), date: today };
        set((s) => ({
          dictationAttempts: [attempt, ...s.dictationAttempts.slice(0, 199)],
          lastDictationLessonId: rec.lessonId,
          studySecondsByDate: {
            ...s.studySecondsByDate,
            [today]: (s.studySecondsByDate[today] ?? 0) + Math.max(10, Math.round(rec.durationSec)),
          },
          activeDates: s.activeDates.includes(today)
            ? s.activeDates
            : [...s.activeDates, today],
        }));
        get().awardXp(
          `dict_${rec.sentenceId}_${today}`,
          rec.isPerfect ? 25 : 10,
          `Nghe chép chính tả (${rec.accuracy}%)`
        );
      },

      recordTestAttempt: (rec) => {
        const today = todayISO();
        const entry: TestAttemptRecord = { ...rec, id: uid("ta"), date: today };
        set((s) => ({
          testAttempts: [entry, ...s.testAttempts],
          studySecondsByDate: {
            ...s.studySecondsByDate,
            [today]: (s.studySecondsByDate[today] ?? 0) + Math.round(rec.durationSec),
          },
          activeDates: s.activeDates.includes(today)
            ? s.activeDates
            : [...s.activeDates, today],
        }));
        get().awardXp(`test_${entry.id}`, rec.kind === "full" ? 120 : 40, `Hoàn thành ${rec.title}`);
      },

      logMistake: (rec) => {
        const today = todayISO();
        set((s) => {
          const existing = s.mistakes.find((m) => m.questionId === rec.questionId);
          if (existing) {
            return {
              mistakes: s.mistakes.map((m) =>
                m.id === existing.id
                  ? {
                      ...m,
                      occurrences: m.occurrences + 1,
                      lastSeen: today,
                      understood: false,
                      userAnswer: rec.userAnswer,
                    }
                  : m
              ),
            };
          }
          const created: MistakeRecord = {
            ...rec,
            id: uid("ms"),
            note: "",
            understood: false,
            occurrences: 1,
            lastSeen: today,
          };
          return { mistakes: [created, ...s.mistakes] };
        });
      },

      updateMistake: (id, patch) =>
        set((s) => ({
          mistakes: s.mistakes.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        })),

      deleteMistake: (id) =>
        set((s) => ({ mistakes: s.mistakes.filter((m) => m.id !== id) })),

      addTodo: (text) => {
        const clean = text.trim();
        if (!clean) return;
        set((s) => ({
          todos: [{ id: uid("td"), text: clean, done: false, createdAt: todayISO() }, ...s.todos],
        }));
      },

      toggleTodo: (id) =>
        set((s) => ({
          todos: s.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
        })),

      deleteTodo: (id) =>
        set((s) => ({ todos: s.todos.filter((t) => t.id !== id) })),

      setStudyBackground: (id) => set({ studyBackgroundId: id }),

      createAiConversation: (title = "Cuộc trò chuyện mới") => {
        const id = uid("conv");
        const conv: AiConversation = {
          id,
          title,
          messages: [],
          updatedAt: new Date().toISOString(),
        };
        set((s) => ({
          aiConversations: [conv, ...s.aiConversations],
          activeConversationId: id,
        }));
        return id;
      },

      renameAiConversation: (id, title) =>
        set((s) => ({
          aiConversations: s.aiConversations.map((c) =>
            c.id === id ? { ...c, title: title.trim() || c.title } : c
          ),
        })),

      deleteAiConversation: (id) =>
        set((s) => {
          const next = s.aiConversations.filter((c) => c.id !== id);
          return {
            aiConversations: next,
            activeConversationId:
              s.activeConversationId === id ? (next[0]?.id ?? null) : s.activeConversationId,
          };
        }),

      setActiveConversation: (id) => set({ activeConversationId: id }),

      appendAiMessage: (conversationId, msg) =>
        set((s) => ({
          aiConversations: s.aiConversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    { ...msg, id: uid("msg"), createdAt: new Date().toISOString() },
                  ],
                  updatedAt: new Date().toISOString(),
                }
              : c
          ),
        })),

      addContentReport: (targetType, targetId, reason) =>
        set((s) => ({
          contentReports: [
            {
              id: uid("rep"),
              targetType,
              targetId,
              reason: reason.trim(),
              status: "open",
              createdAt: todayISO(),
            },
            ...s.contentReports,
          ],
        })),

      resolveContentReport: (id) =>
        set((s) => ({
          contentReports: s.contentReports.map((r) =>
            r.id === id ? { ...r, status: "resolved" } : r
          ),
        })),

      setAccountRole: (accountId, role) =>
        set((s) => ({
          accounts: s.accounts.map((a) => (a.id === accountId ? { ...a, role } : a)),
        })),

      addAdminWord: (item) =>
        set((s) => ({
          adminCustomWords: [{ ...item, id: uid("adm"), createdAt: todayISO() }, ...s.adminCustomWords],
        })),

      deleteAdminWord: (id) =>
        set((s) => ({
          adminCustomWords: s.adminCustomWords.filter((w) => w.id !== id),
        })),

      resetAllLocalData: () => set({ ...INITIAL_DATA }),
    }),
    {
      name: "toeic-with-duong-app-v1",
      version: 1,
    }
  )
);
