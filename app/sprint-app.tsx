'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { skillGuides } from './skill-guides';
import LabsPage from './labs';
import CertificationHub, { type HubCertSummary } from './components/CertificationHub';
import { DomainReadinessChart, ScoreTrajectoryChart } from './components/AcademyCharts';
import type {
  CertId,
  CertificationMeta,
  Domain,
  Lesson,
  NavPage,
  Question,
  ResourcePath,
  SavedProgress,
  ScoreEntry,
  StudyDay,
  VideoResource,
} from './types';
import {
  dp700Domains,
  dp700LearningSteps,
  dp700LessonCatalog,
  dp700Meta,
  dp700Modules,
  dp700ResourcePaths,
  dp700StudyPlan,
  dp700Videos,
  type FabricModuleRef,
} from './data/dp700-curriculum';
import { dp700Questions } from './data/dp700-questions';
import {
  dp800Domains,
  dp800LearningSteps,
  dp800LessonCatalog,
  dp800Meta,
  dp800Questions,
  dp800ResourcePaths,
  dp800StudyPlan,
  dp800Videos,
} from './data/dp800-curriculum';

type CertConfig = {
  meta: CertificationMeta;
  domains: Domain[];
  studyPlan: StudyDay[];
  questions: Question[];
  lessonCatalog: Lesson[];
  resourcePaths: ResourcePath[];
  videos: VideoResource[];
  learningSteps: string[][];
  modules?: FabricModuleRef[];
};

const CERTS: Record<CertId, CertConfig> = {
  dp700: {
    meta: dp700Meta,
    domains: dp700Domains,
    studyPlan: dp700StudyPlan,
    questions: dp700Questions,
    lessonCatalog: dp700LessonCatalog,
    resourcePaths: dp700ResourcePaths,
    videos: dp700Videos,
    learningSteps: dp700LearningSteps,
    modules: dp700Modules,
  },
  dp800: {
    meta: dp800Meta,
    domains: dp800Domains,
    studyPlan: dp800StudyPlan,
    questions: dp800Questions,
    lessonCatalog: dp800LessonCatalog,
    resourcePaths: dp800ResourcePaths,
    videos: dp800Videos,
    learningSteps: dp800LearningSteps,
  },
};

const CERT_IDS: CertId[] = ['dp700', 'dp800'];
const ACTIVE_CERT_KEY = 'dp-active-cert';

const nav: { name: NavPage; icon: string }[] = [
  { name: 'Overview', icon: '◷' },
  { name: 'Study Plan', icon: '▤' },
  { name: 'Syllabus', icon: '⌘' },
  { name: 'Notes', icon: '▧' },
  { name: 'Labs & Projects', icon: '⚒' },
  { name: 'Question Bank', icon: '☰' },
  { name: 'Daily Quiz', icon: '✓' },
  { name: 'Mock Exam', icon: '◫' },
  { name: 'Progress & Analytics', icon: '◌' },
  { name: 'Resources', icon: '↗' },
];

const fresh: SavedProgress = {
  done: [],
  understood: [],
  bookmarked: [],
  scores: [],
  scoreHistory: [],
  missedIds: [],
  examDate: '2026-11-29',
  hours: 2.5,
  streak: 0,
  planDates: {},
  activityDates: [],
};

function displayDate(s: string) {
  return new Date(`${s}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
function localISODate(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(s: string, n: number) {
  const d = new Date(`${s}T12:00:00`);
  d.setDate(d.getDate() + n);
  return localISODate(d);
}
function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
}
function schedulePlan(studyPlan: StudyDay[], examDate: string, today = localISODate()) {
  const span = Math.max(1, daysBetween(today, examDate));
  return Object.fromEntries(studyPlan.map((d, i) => [String(d.day), addDays(today, Math.min(span - 1, Math.floor((i * span) / studyPlan.length)))]));
}
function rescheduleRemaining(studyPlan: StudyDay[], examDate: string, today: string, done: string[], current: Record<string, string> = {}) {
  const remaining = studyPlan.map((d) => d.day).filter((n) => !done.includes(String(n)));
  const span = Math.max(1, daysBetween(today, examDate));
  const dates = { ...current };
  remaining.forEach((n, i) => {
    dates[String(n)] = addDays(today, Math.min(span - 1, Math.floor((i * span) / remaining.length)));
  });
  return dates;
}
function currentStreak(activityDates: string[] = []) {
  const activity = new Set(activityDates);
  let date = localISODate();
  if (!activity.has(date)) date = addDays(date, -1);
  let count = 0;
  while (activity.has(date)) {
    count++;
    date = addDays(date, -1);
  }
  return count;
}
function percent(studyPlan: StudyDay[], done: string[], d: string) {
  const days = studyPlan.filter((x) => x.domain === d);
  return days.length ? Math.round((days.filter((x) => done.includes(String(x.day))).length / days.length) * 100) : 0;
}
function skillProgress(understood: string[], domain: Domain) {
  const skills = domain.groups.flatMap((g) => g.skills);
  return skills.length ? Math.round((skills.filter((skill) => understood.includes(skill)).length / skills.length) * 100) : 0;
}
function shuffled<T>(items: T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function selectMockQuestions(bank: Question[], domainMix: [number, number, number]) {
  return shuffled(['D1', 'D2', 'D3'].flatMap((domain, i) => shuffled(bank.filter((q) => q.domain === domain)).slice(0, domainMix[i])));
}
function findRelatedPractice(topic: string, domains: Domain[], studyPlan: StudyDay[], questions: Question[]) {
  if (!questions.length) return null;
  const normalized = topic.toLowerCase();
  const domain =
    domains.find((d) => d.groups.some((g) => g.skills.includes(topic)))?.id ??
    studyPlan.find((p) => p.topics.includes(topic))?.domain;
  const stop = new Set(['with', 'from', 'using', 'implement', 'configure', 'design', 'choose', 'create', 'and', 'the', 'for', 'data', 'database', 'solutions', 'search', 'skills']);
  const terms = normalized.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !stop.has(w));
  const ranked = questions
    .filter((q) => !domain || q.domain === domain)
    .map((q) => {
      const title = q.topic.toLowerCase();
      const body = `${q.question} ${q.explanation}`.toLowerCase();
      const score = terms.reduce((n, w) => n + (title.includes(w) ? 4 : 0) + (body.includes(w) ? 1 : 0), 0);
      return { q, score };
    })
    .sort((a, b) => b.score - a.score);
  return ranked[0]?.score ? ranked[0].q : null;
}

function loadSavedForCert(cert: CertConfig): SavedProgress {
  let initial: SavedProgress = { ...fresh };
  try {
    const raw = localStorage.getItem(cert.meta.storageKey);
    if (raw) initial = { ...fresh, ...JSON.parse(raw) };
  } catch {}
  const today = localISODate();
  if (!initial.examDate || initial.examDate <= today) initial.examDate = addDays(today, 30);
  if (!Object.keys(initial.planDates ?? {}).length) initial.planDates = schedulePlan(cert.studyPlan, initial.examDate, today);
  return initial;
}

function computeDomainReadiness(domains: Domain[], studyPlan: StudyDay[], saved: SavedProgress) {
  const history = saved.scoreHistory ?? [];
  return domains.map((d) => {
    let correct = 0;
    let total = 0;
    history.forEach((h) => {
      const b = h.domainBreakdown?.[d.id];
      if (b) {
        correct += b.correct;
        total += b.total;
      }
    });
    return {
      id: d.id,
      title: d.title,
      planPct: percent(studyPlan, saved.done, d.id),
      skillPct: skillProgress(saved.understood, d),
      accuracyPct: total ? Math.round((correct / total) * 100) : null,
      correct,
      total,
    };
  });
}

function buildHubSummary(id: CertId, savedOverride?: SavedProgress): HubCertSummary {
  const c = CERTS[id];
  const saved = savedOverride ?? loadSavedForCert(c);
  const allSkills = c.domains.flatMap((d) => d.groups.flatMap((g) => g.skills));
  const totalSkills = allSkills.length;
  const understoodCount = allSkills.filter((s) => saved.understood.includes(s)).length;
  return {
    id,
    meta: c.meta,
    domains: c.domains,
    studyPlan: c.studyPlan,
    questionCount: c.questions.length,
    totalSkills,
    understoodCount,
    saved,
    labTotalCount: id === 'dp800' ? totalSkills : c.studyPlan.length,
  };
}

export default function SprintApp() {
  const [viewMode, setViewMode] = useState<'hub' | 'workspace'>('hub');
  const [certId, setCertId] = useState<CertId>('dp700');
  const cert = CERTS[certId];
  const { meta, domains, studyPlan, questions } = cert;

  const [page, setPage] = useState<NavPage>('Overview');
  const [saved, setSaved] = useState<SavedProgress>(fresh);
  const [allSummaries, setAllSummaries] = useState<Record<CertId, HubCertSummary>>(() => ({
    dp700: buildHubSummary('dp700', fresh),
    dp800: buildHubSummary('dp800', fresh),
  }));
  const [loadedKey, setLoadedKey] = useState<string>('');
  const [toast, setToast] = useState('');
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState<'ALL' | 'D1' | 'D2' | 'D3'>('ALL');
  const [openDomains, setOpenDomains] = useState<string[]>(['D1']);
  const [topic, setTopic] = useState(dp700Meta.defaultTopic);
  const [practiceTopic, setPracticeTopic] = useState('');
  const [qIndex, setQIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionScore, setSessionScore] = useState(0);
  const [dailyAnswered, setDailyAnswered] = useState<{ q: Question; picked: number }[]>([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [dailySession, setDailySession] = useState(0);
  const [dark, setDark] = useState(false);
  const [darkReady, setDarkReady] = useState(false);
  const [rebalance, setRebalance] = useState(false);
  const [mockActive, setMockActive] = useState(false);
  const [mockSession, setMockSession] = useState(0);
  const [importError, setImportError] = useState('');

  useEffect(() => {
    let initialCert: CertId = 'dp700';
    let initialMode: 'hub' | 'workspace' = 'hub';
    try {
      const paramCert = new URLSearchParams(window.location.search).get('cert');
      const storedCert = localStorage.getItem(ACTIVE_CERT_KEY);
      if (paramCert === 'dp700' || paramCert === 'dp800') {
        initialCert = paramCert;
        initialMode = 'workspace';
      } else if (storedCert === 'dp700' || storedCert === 'dp800') {
        initialCert = storedCert;
      }
    } catch {}

    const activeCert = CERTS[initialCert];
    const dp700Loaded = loadSavedForCert(CERTS.dp700);
    const dp800Loaded = loadSavedForCert(CERTS.dp800);

    setCertId(initialCert);
    setViewMode(initialMode);
    setTopic(activeCert.meta.defaultTopic);
    setSaved(initialCert === 'dp700' ? dp700Loaded : dp800Loaded);
    setLoadedKey(activeCert.meta.storageKey);
    setAllSummaries({
      dp700: buildHubSummary('dp700', dp700Loaded),
      dp800: buildHubSummary('dp800', dp800Loaded),
    });

    if ('serviceWorker' in navigator) {
      if (process.env.NODE_ENV === 'production') navigator.serviceWorker.register('/sw.js').catch(() => {});
      else
        navigator.serviceWorker
          .getRegistrations()
          .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
          .then(() => caches.keys())
          .then((keys) => Promise.all(keys.filter((key) => key.startsWith('dp800-sprint-')).map((key) => caches.delete(key))))
          .catch(() => {});
    }
  }, []);

  useEffect(() => {
    setDark(localStorage.getItem('dp800-dark-mode') === 'true');
    setDarkReady(true);
  }, []);

  useEffect(() => {
    if (!darkReady) return;
    localStorage.setItem('dp800-dark-mode', String(dark));
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark, darkReady]);

  useEffect(() => {
    if (loadedKey === meta.storageKey) {
      localStorage.setItem(meta.storageKey, JSON.stringify(saved));
      setAllSummaries((prev) => ({
        ...prev,
        [certId]: buildHubSummary(certId, saved),
      }));
    }
  }, [saved, loadedKey, meta.storageKey, certId]);

  useEffect(() => {
    if (viewMode === 'hub') {
      document.title = 'Meridian Data Academy — DP-700 & DP-800 Certification Prep';
    } else {
      document.title = `${meta.code} · Meridian Data Academy — ${meta.shortTitle}`;
    }
  }, [viewMode, meta.code, meta.shortTitle]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  function openCertificationWorkspace(targetId: CertId, targetPage: NavPage = 'Overview') {
    const nextCert = CERTS[targetId];
    const nextSaved = targetId === certId && loadedKey === nextCert.meta.storageKey ? saved : loadSavedForCert(nextCert);
    try {
      localStorage.setItem(ACTIVE_CERT_KEY, targetId);
    } catch {}
    setCertId(targetId);
    setSaved(nextSaved);
    setLoadedKey(nextCert.meta.storageKey);
    setTopic(nextCert.meta.defaultTopic);
    setPracticeTopic('');
    setPlanFilter('ALL');
    setOpenDomains(['D1']);
    setSearch('');
    setChoice(null);
    setShowAnswer(false);
    setQIndex(0);
    setSessionScore(0);
    setDailyAnswered([]);
    setQuizComplete(false);
    setMockActive(false);
    setRebalance(false);
    setImportError('');
    setPage(targetPage);
    setViewMode('workspace');
    if (targetPage === 'Daily Quiz') setDailySession((x) => x + 1);
  }

  function switchCert(nextId: CertId) {
    if (nextId === certId) return;
    openCertificationWorkspace(nextId, page);
    setToast(`Switched to ${CERTS[nextId].meta.code}`);
  }

  function returnToHub() {
    setAllSummaries({
      dp700: buildHubSummary('dp700', certId === 'dp700' ? saved : undefined),
      dp800: buildHubSummary('dp800', certId === 'dp800' ? saved : undefined),
    });
    setMockActive(false);
    setViewMode('hub');
  }

  const activePlan = studyPlan.map((d) => ({ ...d, date: saved.planDates?.[String(d.day)] ?? d.date, mins: Math.round(saved.hours * 60) }));
  const today = localISODate();
  const day =
    activePlan.find((d) => d.date <= today && !saved.done.includes(String(d.day))) ??
    activePlan.find((d) => d.date >= today && !saved.done.includes(String(d.day))) ??
    activePlan.find((d) => !saved.done.includes(String(d.day))) ??
    activePlan[activePlan.length - 1];
  const mockQuestions = useMemo(() => selectMockQuestions(questions, meta.domainMix), [questions, meta.domainMix, mockSession]);
  const dayDone = saved.done.includes(String(day.day));
  const qList = useMemo(() => shuffled(questions.filter((q) => q.domain === day.domain)).slice(0, 5), [questions, day.domain, dailySession]);
  const currentQ = qList.length ? qList[qIndex % qList.length] : null;
  const totalSkills = domains.reduce((acc, d) => acc + d.groups.reduce((a, g) => a + g.skills.length, 0), 0);
  const understoodCount = domains.flatMap((d) => d.groups.flatMap((g) => g.skills)).filter((s) => saved.understood.includes(s)).length;
  const recent14Days = Array.from({ length: 14 }, (_, i) => addDays(today, i - 13));
  const activitySet = new Set(saved.activityDates ?? []);
  const missedQuestions = questions.filter((q) => (saved.missedIds ?? []).includes(q.id));
  const domainReadiness = useMemo(() => computeDomainReadiness(domains, studyPlan, saved), [domains, studyPlan, saved]);

  function switchPage(p: NavPage) {
    setPage(p);
    setSearch('');
    setChoice(null);
    setShowAnswer(false);
    setQIndex(0);
    setSessionScore(0);
    setDailyAnswered([]);
    setQuizComplete(false);
    setImportError('');
    if (p === 'Daily Quiz') setDailySession((x) => x + 1);
    if (p !== 'Mock Exam') setMockActive(false);
  }

  function recordActivity(s: SavedProgress): { activityDates: string[]; streak: number } {
    const activityDates = [...new Set([...(s.activityDates ?? []), today])];
    return { activityDates, streak: currentStreak(activityDates) };
  }

  function toggleDay(n: number) {
    setSaved((s) => {
      const exists = s.done.includes(String(n));
      const activityDates = exists ? s.activityDates ?? [] : [...new Set([...(s.activityDates ?? []), today])];
      return {
        ...s,
        done: exists ? s.done.filter((x) => x !== String(n)) : [...s.done, String(n)],
        activityDates,
        streak: currentStreak(activityDates),
      };
    });
  }

  function markUnderstood() {
    const id = topic;
    setSaved((s) => ({ ...s, understood: s.understood.includes(id) ? s.understood.filter((x) => x !== id) : [...s.understood, id] }));
  }

  function finishQuestion() {
    if (choice === null || !currentQ) return;
    setShowAnswer(true);
    setDailyAnswered((prev) => [...prev, { q: currentQ, picked: choice }]);
    if (choice === currentQ.answer) setSessionScore((x) => x + 1);
  }

  function nextQuestion() {
    if (qIndex + 1 >= qList.length) {
      const pct = Math.round((sessionScore / qList.length) * 100);
      const entry: ScoreEntry = {
        date: today,
        mode: 'daily',
        percent: pct,
        correct: sessionScore,
        total: qList.length,
        domainBreakdown: { [day.domain]: { correct: sessionScore, total: qList.length } },
      };
      setSaved((s) => {
        const missedSet = new Set(s.missedIds ?? []);
        dailyAnswered.forEach(({ q, picked }) => {
          if (picked === q.answer) missedSet.delete(q.id);
          else missedSet.add(q.id);
        });
        return {
          ...s,
          ...recordActivity(s),
          scores: [...s.scores, pct],
          scoreHistory: [...(s.scoreHistory ?? []), entry],
          missedIds: Array.from(missedSet),
        };
      });
      setQuizComplete(true);
      setToast(`Daily check complete · ${sessionScore}/${qList.length} correct`);
      return;
    }
    setQIndex((x) => x + 1);
    setChoice(null);
    setShowAnswer(false);
  }

  function recordBankAnswer(q: Question, isCorrect: boolean) {
    setSaved((s) => {
      const missedSet = new Set(s.missedIds ?? []);
      if (isCorrect) missedSet.delete(q.id);
      else missedSet.add(q.id);
      return {
        ...s,
        ...recordActivity(s),
        missedIds: Array.from(missedSet),
      };
    });
  }

  function clearMissedId(id: string) {
    setSaved((s) => ({ ...s, missedIds: (s.missedIds ?? []).filter((x) => x !== id) }));
  }

  function exportProgress() {
    const blob = new Blob([JSON.stringify(saved, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${meta.id}-academy-progress.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importProgress(file: File) {
    setImportError('');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (!data || typeof data !== 'object' || !Array.isArray(data.done) || !Array.isArray(data.understood)) {
          throw new Error('Missing required study plan or syllabus arrays.');
        }
        setSaved({ ...fresh, ...data });
        setToast(`Imported ${meta.code} progress snapshot`);
      } catch {
        setImportError(`Unable to import "${file.name}". Please select a valid ${meta.code} JSON export created by this academy.`);
      }
    };
    reader.onerror = () => {
      setImportError(`Could not read "${file.name}" from disk.`);
    };
    reader.readAsText(file);
  }

  function clearProgress() {
    const examDate = addDays(today, 30);
    setSaved({ ...fresh, examDate, planDates: schedulePlan(studyPlan, examDate, today) });
    setToast(`${meta.code} progress cleared`);
  }

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: `${meta.code} · Meridian Data Academy`, text: `Structured study workspace for ${meta.code}.`, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        setToast('Workspace link copied to clipboard');
      }
    } catch {}
  }

  function rebalancePlan() {
    const remaining = activePlan.filter((d) => !saved.done.includes(String(d.day)));
    if (!remaining.length) {
      setToast('All study sessions are complete');
      return;
    }
    const nextDates = rescheduleRemaining(studyPlan, saved.examDate, today, saved.done, saved.planDates);
    setSaved((s) => ({ ...s, planDates: nextDates }));
    setRebalance(true);
    setToast(`Rescheduled ${remaining.length} sessions before exam day`);
  }

  if (viewMode === 'hub') {
    return (
      <div className={dark ? 'dark' : ''}>
        <CertificationHub summaries={allSummaries} dark={dark} onToggleDark={() => setDark((x) => !x)} onOpenCert={openCertificationWorkspace} />
        {toast && (
          <div role="status" className="toast">
            {toast}
          </div>
        )}
      </div>
    );
  }

  const planCompletionPct = Math.round((saved.done.length / Math.max(1, activePlan.length)) * 100);
  const filteredPlan = activePlan
    .filter((d) => planFilter === 'ALL' || d.domain === planFilter)
    .filter((d) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return d.title.toLowerCase().includes(q) || d.lab.toLowerCase().includes(q) || d.topics.some((t) => t.toLowerCase().includes(q));
    });

  const syllabusMatchesCount = domains.reduce((count, d) => {
    const m = d.groups.reduce(
      (gCount, g) => gCount + g.skills.filter((s) => !search.trim() || s.toLowerCase().includes(search.toLowerCase()) || g.name.toLowerCase().includes(search.toLowerCase())).length,
      0,
    );
    return count + m;
  }, 0);

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">
              <img src="/microsoft-certified-associate-badge.svg" alt="Microsoft Certified Associate badge" />
            </div>
            <div>
              <div className="brand-title">Meridian Data</div>
              <div className="brand-sub">{meta.code} Workspace</div>
            </div>
          </div>

          <button type="button" className="sidebar-hub-btn" onClick={returnToHub}>
            <span>← All Certifications</span>
            <span className="tabular">Hub</span>
          </button>

          <div className="sidebar-cert" role="group" aria-label="Select certification">
            {CERT_IDS.map((id) => (
              <button key={id} type="button" className={`cert-btn ${certId === id ? 'active' : ''}`} onClick={() => switchCert(id)}>
                {CERTS[id].meta.code}
              </button>
            ))}
          </div>

          <div>
            <div className="nav-label">Curriculum Workspace</div>
            <nav className="nav-list">
              {nav.map((n) => (
                <button key={n.name} className={`nav-item ${page === n.name ? 'active' : ''}`} onClick={() => switchPage(n.name)}>
                  <span className="nav-icon" aria-hidden="true">
                    {n.icon}
                  </span>
                  {n.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="sidebar-bottom">
            {meta.code} · {totalSkills} skills · {questions.length} questions
            <br />
            Outline checked {meta.syllabusCheckedDate}
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <div className="crumb">
              <button type="button" className="crumb-btn" onClick={returnToHub}>
                Certification Hub
              </button>
              <span aria-hidden="true">/</span>
              <span>{meta.code}</span>
              <span aria-hidden="true">/</span>
              <strong>{page}</strong>
            </div>
            <div className="topright">
              <div className="mobile-cert-switch" role="group" aria-label="Switch exam track">
                {CERT_IDS.map((id) => (
                  <button key={id} type="button" className={`cert-btn ${certId === id ? 'active' : ''}`} onClick={() => switchCert(id)}>
                    {CERTS[id].meta.code}
                  </button>
                ))}
              </div>
              <span className="tabular">Exam {displayDate(saved.examDate)}</span>
              <button className="iconbutton" title="Toggle color theme" aria-label="Toggle color theme" onClick={() => setDark((x) => !x)}>
                {dark ? '☼' : '◐'}
              </button>
            </div>
          </header>

          <div className="active-exam-banner">
            <div>
              <strong>{meta.code}</strong> · {meta.title} <span aria-hidden="true">—</span> {meta.examTitle}
            </div>
            <div className="meta-line">
              <span>Plan {planCompletionPct}%</span>
              <span aria-hidden="true">·</span>
              <span>
                {understoodCount}/{totalSkills} skills
              </span>
              <span aria-hidden="true">·</span>
              <span>Pass {meta.passingScore}/1000</span>
            </div>
          </div>

          <div className="content">
            {page === 'Overview' && (
              <>
                <div className="headerrow">
                  <div>
                    <div className="eyebrow">{day.date < today ? 'Catch up on your next unfinished session' : 'Next scheduled session'}</div>
                    <h1 className="title">
                      {meta.code}: {day.title}
                    </h1>
                    <div className="meta-line">
                      <span>{displayDate(day.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Day {day.day} of {activePlan.length}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{Math.max(0, daysBetween(today, saved.examDate))} days to exam</span>
                      <span aria-hidden="true">·</span>
                      <span>{saved.hours}h planned</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        setTopic(day.topics[0]);
                        switchPage('Notes');
                      }}
                    >
                      Open today’s notes →
                    </button>
                    <button className="btn btn-secondary" onClick={() => switchPage('Daily Quiz')}>
                      Daily quiz
                    </button>
                  </div>
                </div>

                <div className="grid stats">
                  {[
                    { l: 'Study plan', v: `${planCompletionPct}%`, n: `${saved.done.length} of ${activePlan.length} sessions` },
                    { l: 'Skills understood', v: `${understoodCount}/${totalSkills}`, n: `${Math.round((understoodCount / Math.max(1, totalSkills)) * 100)}% syllabus confidence` },
                    {
                      l: 'Practice average',
                      v: saved.scores.length ? `${Math.round(saved.scores.reduce((a, b) => a + b, 0) / saved.scores.length)}%` : '—',
                      n: saved.scores.length ? `${saved.scores.length} quizzes & mocks` : 'No attempts recorded yet',
                    },
                    { l: 'Study streak', v: `${saved.streak} days`, n: `${missedQuestions.length} missed items queued` },
                  ].map((x) => (
                    <div className="card" key={x.l}>
                      <div className="stat-label">{x.l}</div>
                      <div className="stat-value">{x.v}</div>
                      <div className="stat-note">{x.n}</div>
                    </div>
                  ))}
                </div>

                <div className="grid dash-grid">
                  <section className="card">
                    <div className="section-head">
                      <h2 className="section-title">Today’s session checklist</h2>
                      <button className="textlink" onClick={() => switchPage('Study Plan')}>
                        Full 30-day plan →
                      </button>
                    </div>
                    <div className="plan-item">
                      <button aria-label="Mark today's session complete" className={`plan-check ${dayDone ? 'done' : ''}`} onClick={() => toggleDay(day.day)}>
                        {dayDone ? '✓' : ''}
                      </button>
                      <div className="plan-copy">
                        <div className="plan-title">{day.title}</div>
                        <div className="plan-meta">
                          Session {day.day} · {day.domain} · {displayDate(day.date)}
                        </div>
                      </div>
                      <span className="time">{(day.mins / 60).toFixed(1)}h</span>
                    </div>
                    {day.topics.map((x, i) => (
                      <div className="plan-item" key={i}>
                        <button
                          aria-label={`Mark ${x} understood`}
                          className={`plan-check ${saved.understood.includes(x) ? 'done' : ''}`}
                          onClick={() =>
                            setSaved((s) => ({
                              ...s,
                              understood: s.understood.includes(x) ? s.understood.filter((k) => k !== x) : [...s.understood, x],
                            }))
                          }
                        >
                          {saved.understood.includes(x) ? '✓' : ''}
                        </button>
                        <div className="plan-copy">
                          <div className="plan-title">{x}</div>
                          <div className="plan-meta">Measured syllabus topic</div>
                        </div>
                        <button
                          className="textlink"
                          onClick={() => {
                            setTopic(x);
                            switchPage('Notes');
                          }}
                        >
                          Notes →
                        </button>
                      </div>
                    ))}
                    <div className="callout-surface">
                      <strong>Applied lab:</strong> {day.lab}
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      <button className="btn btn-secondary" onClick={() => switchPage('Labs & Projects')}>
                        Open Labs & Projects
                      </button>
                      <button className="btn btn-secondary" onClick={() => switchPage('Question Bank')}>
                        Browse {questions.length} questions
                      </button>
                    </div>
                  </section>

                  <div className="grid" style={{ alignContent: 'start' }}>
                    <section className="card">
                      <div className="section-head">
                        <h2 className="section-title">Domain readiness</h2>
                        <button className="textlink" onClick={() => switchPage('Progress & Analytics')}>
                          Analytics →
                        </button>
                      </div>
                      <DomainReadinessChart items={domainReadiness} />
                      <div style={{ marginTop: 18, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                        <div className="stat-label">14-day study consistency ({saved.streak} day streak)</div>
                        <div className="calendar-strip">
                          {recent14Days.map((d) => (
                            <div className="cal-day" key={d} title={d}>
                              <div>{d.slice(8)}</div>
                              <div className={`cal-dot ${activitySet.has(d) ? 'on' : ''}`} />
                            </div>
                          ))}
                        </div>
                      </div>
                    </section>

                    <section className="card">
                      <div className="section-head">
                        <h2 className="section-title">Exam readiness tools</h2>
                      </div>
                      <p className="subtitle" style={{ fontSize: 13, marginBottom: 14 }}>
                        {missedQuestions.length > 0
                          ? `${missedQuestions.length} missed question${missedQuestions.length === 1 ? '' : 's'} queued for review.`
                          : `Practice with ${questions.length} ${meta.code} scenario questions or launch a ${meta.mockDurationMinutes}-minute mock exam.`}
                      </p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button className="btn btn-secondary" onClick={() => switchPage('Mock Exam')}>
                          Mock Exam ({meta.mockQuestionCount} Qs)
                        </button>
                        <button className="btn btn-secondary" onClick={share}>
                          Share plan
                        </button>
                      </div>
                    </section>
                  </div>
                </div>
              </>
            )}

            {page === 'Study Plan' && (
              <>
                <div className="headerrow">
                  <div>
                    <div className="eyebrow">
                      {activePlan.length} sessions · {displayDate(activePlan[0].date)} — {displayDate(activePlan[activePlan.length - 1].date)}
                    </div>
                    <h1 className="title">{meta.code} Study Plan</h1>
                    <p className="subtitle">A balanced 30-session route across all three {meta.code} domains, scaled to {saved.hours}h per session.</p>
                  </div>
                  <button className="btn btn-secondary" onClick={rebalancePlan}>
                    Rebalance remaining
                  </button>
                </div>

                <div className="toolbar">
                  <input className="search" placeholder="Filter sessions by topic or lab…" value={search} onChange={(e) => setSearch(e.target.value)} />
                  <div className="segmented" role="group" aria-label="Filter sessions by domain">
                    {(['ALL', 'D1', 'D2', 'D3'] as const).map((d) => (
                      <button key={d} className={`seg-btn ${planFilter === d ? 'active' : ''}`} onClick={() => setPlanFilter(d)}>
                        {d === 'ALL' ? 'All domains' : d}
                      </button>
                    ))}
                  </div>
                  <span className="time" style={{ marginLeft: 'auto' }}>
                    {saved.done.length} of {activePlan.length} complete
                  </span>
                </div>

                {rebalance && (
                  <div className="callout-surface accent">
                    Remaining unfinished sessions have been redistributed between today and {displayDate(saved.examDate)}.
                  </div>
                )}

                {filteredPlan.length === 0 ? (
                  <div className="card empty">
                    <h2 className="empty-title">No sessions match your filter</h2>
                    <p className="subtitle" style={{ margin: '0 auto 14px' }}>
                      Adjust your search term or domain selection to inspect the full 30-day curriculum.
                    </p>
                    <button
                      className="btn btn-secondary"
                      onClick={() => {
                        setSearch('');
                        setPlanFilter('ALL');
                      }}
                    >
                      Clear filters
                    </button>
                  </div>
                ) : (
                  <div className="grid" style={{ gap: 10 }}>
                    {filteredPlan.map((d) => (
                      <div className="card" key={d.day} style={{ padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
                        <button
                          aria-label={`Mark Day ${d.day} complete`}
                          className={`plan-check ${saved.done.includes(String(d.day)) ? 'done' : ''}`}
                          onClick={() => toggleDay(d.day)}
                        >
                          {saved.done.includes(String(d.day)) ? '✓' : ''}
                        </button>
                        <div style={{ width: 44, color: 'var(--text-muted)', fontSize: 11 }} className="tabular">
                          DAY
                          <br />
                          <strong style={{ fontSize: 17, color: 'var(--text)' }}>{String(d.day).padStart(2, '0')}</strong>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div className="plan-title">{d.title}</div>
                          <div className="plan-meta tabular">
                            {displayDate(d.date)} · {d.domain} · {(d.mins / 60).toFixed(1)}h · Lab: {d.lab}
                          </div>
                          <div className="plan-meta">{d.topics.join(' · ')}</div>
                        </div>
                        <button
                          className="textlink"
                          onClick={() => {
                            setTopic(d.topics[0]);
                            switchPage('Notes');
                          }}
                        >
                          Study →
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="footer">Exam target: {displayDate(saved.examDate)}. Adjust your exam date and daily hours in Progress & Analytics.</div>
              </>
            )}

            {page === 'Syllabus' && (
              <>
                <div className="headerrow">
                  <div>
                    <div className="eyebrow">Skills measured · {meta.code}</div>
                    <h1 className="title">{meta.title} Syllabus</h1>
                    <p className="subtitle">
                      {totalSkills} focused study topics verified on {meta.syllabusCheckedDate}. Click any skill to open its dedicated note.
                    </p>
                  </div>
                  <a className="btn btn-secondary" href={meta.studyGuideUrl} target="_blank" rel="noreferrer">
                    Official study guide ↗
                  </a>
                </div>

                <div className="toolbar">
                  <input className="search" placeholder="Search syllabus skills…" value={search} onChange={(e) => setSearch(e.target.value)} />
                  <span className="time" style={{ marginLeft: 'auto' }}>
                    {understoodCount} of {totalSkills} skills understood
                  </span>
                </div>

                {syllabusMatchesCount === 0 ? (
                  <div className="card empty">
                    <h2 className="empty-title">No syllabus objectives match “{search}”</h2>
                    <p className="subtitle" style={{ margin: '0 auto 14px' }}>
                      Try a broader keyword such as Lakehouse, KQL, index, security, or RAG.
                    </p>
                    <button className="btn btn-secondary" onClick={() => setSearch('')}>
                      Reset search
                    </button>
                  </div>
                ) : (
                  domains.map((d) => {
                    const matchingGroups = d.groups
                      .map((g) => ({
                        ...g,
                        skills: g.skills.filter((s) => !search.trim() || s.toLowerCase().includes(search.toLowerCase()) || g.name.toLowerCase().includes(search.toLowerCase())),
                      }))
                      .filter((g) => g.skills.length > 0);
                    if (!matchingGroups.length) return null;
                    const isOpen = Boolean(search.trim()) || openDomains.includes(d.id);
                    return (
                      <div key={d.id} className="syllabus-domain">
                        <button
                          className="domain-toggle"
                          onClick={() => setOpenDomains((x) => (x.includes(d.id) ? x.filter((k) => k !== d.id) : [...x, d.id]))}
                        >
                          <span className="domain-letter">{d.id}</span>
                          <span className="domain-text">
                            <strong>{d.title}</strong>
                            <small>
                              {d.groups.reduce((a, g) => a + g.skills.length, 0)} skills · {d.weight} of exam
                            </small>
                          </span>
                          <span style={{ width: 118 }}>
                            <span className="domain-pct">{skillProgress(saved.understood, d)}% understood</span>
                            <div className="progress-track" style={{ marginTop: 6 }}>
                              <div className="progress-fill" style={{ width: `${skillProgress(saved.understood, d)}%` }} />
                            </div>
                          </span>
                          <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>{isOpen ? '−' : '+'}</span>
                        </button>
                        {isOpen && (
                          <div className="skills">
                            {matchingGroups.map((g) => (
                              <div className="skill-group" key={g.name}>
                                <strong>{g.name}</strong>
                                <div className="skill-list">
                                  {g.skills.map((s) => (
                                    <button
                                      key={s}
                                      type="button"
                                      className={`skill-chip ${saved.understood.includes(s) ? 'understood' : ''}`}
                                      onClick={() => {
                                        setTopic(s);
                                        switchPage('Notes');
                                      }}
                                    >
                                      {s} <span aria-hidden="true">{saved.understood.includes(s) ? '✓' : '→'}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                <p className="footer">{meta.storageNote}</p>
              </>
            )}

            {page === 'Notes' && (
              <NotesPage
                cert={cert}
                topic={topic}
                setTopic={setTopic}
                search={search}
                setSearch={setSearch}
                understood={saved.understood}
                toggle={markUnderstood}
                bookmarked={saved.bookmarked}
                setSaved={setSaved}
                onQuiz={() => switchPage('Daily Quiz')}
                onOpenLab={(t: string) => {
                  setPracticeTopic(t);
                  switchPage('Labs & Projects');
                }}
              />
            )}

            {page === 'Labs & Projects' &&
              (certId === 'dp800' ? (
                <LabsPage
                  syllabus={domains.map(({ id, title, groups }) => ({ id, title, groups }))}
                  initialTopic={practiceTopic}
                  onOpenNotes={(t) => {
                    setTopic(t);
                    switchPage('Notes');
                  }}
                  onOpenQuiz={() => switchPage('Daily Quiz')}
                />
              ) : (
                <DP700LabsView
                  studyPlan={studyPlan}
                  modules={cert.modules ?? []}
                  done={saved.done}
                  toggleDay={toggleDay}
                  onOpenNotes={(t) => {
                    setTopic(t);
                    switchPage('Notes');
                  }}
                  onOpenResources={() => switchPage('Resources')}
                />
              ))}

            {page === 'Question Bank' && (
              <QuestionBankView
                cert={cert}
                missedIds={saved.missedIds ?? []}
                bookmarked={saved.bookmarked}
                onAnswer={recordBankAnswer}
                onOpenNotes={(t) => {
                  setTopic(t);
                  switchPage('Notes');
                }}
              />
            )}

            {page === 'Daily Quiz' &&
              (!questions.length || !currentQ ? (
                <section className="card empty">
                  <div className="eyebrow">Practice · {meta.code}</div>
                  <h1 className="title">Practice check for {meta.code}</h1>
                  <p className="subtitle" style={{ margin: '0 auto 18px' }}>
                    No questions matched this domain yet. Open the official practice assessment or review today’s study notes.
                  </p>
                  <a className="btn btn-primary" href={meta.practiceAssessmentUrl} target="_blank" rel="noreferrer">
                    Open official {meta.code} Practice Assessment ↗
                  </a>
                </section>
              ) : quizComplete ? (
                <section className="card">
                  <div className="eyebrow">Daily check complete · {day.domain}</div>
                  <h1 className="title">
                    {sessionScore} of {qList.length} correct.
                  </h1>
                  <p className="subtitle">Your result is saved in Progress & Analytics, and any missed items are queued for review.</p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        setQuizComplete(false);
                        setDailySession((x) => x + 1);
                        setSessionScore(0);
                        setDailyAnswered([]);
                        setQIndex(0);
                        setChoice(null);
                        setShowAnswer(false);
                      }}
                    >
                      Try five new questions
                    </button>
                    <button
                      className="btn btn-secondary"
                      onClick={() => {
                        setTopic(day.topics[0]);
                        switchPage('Notes');
                      }}
                    >
                      Review today’s notes
                    </button>
                  </div>
                </section>
              ) : (
                <QuizPage
                  title="Daily knowledge check"
                  subtitle={`Five randomized ${meta.code} questions from ${day.domain}. Pick an answer, then review the reasoning.`}
                  qList={qList}
                  qIndex={qIndex}
                  choice={choice}
                  setChoice={setChoice}
                  showAnswer={showAnswer}
                  finish={finishQuestion}
                  next={nextQuestion}
                  currentQ={currentQ}
                  score={sessionScore}
                  total={qList.length}
                  reset={() => {
                    setQIndex(0);
                    setChoice(null);
                    setShowAnswer(false);
                    setSessionScore(0);
                    setDailyAnswered([]);
                    setQuizComplete(false);
                    setDailySession((x) => x + 1);
                  }}
                />
              ))}

            {page === 'Mock Exam' &&
              (mockActive ? (
                <MockExamPage
                  key={`${certId}-${mockSession}`}
                  domains={domains}
                  durationMinutes={meta.mockDurationMinutes}
                  questions={mockQuestions}
                  onFinish={(result) => {
                    const entry: ScoreEntry = {
                      date: today,
                      mode: 'mock',
                      percent: result.percent,
                      correct: result.correct,
                      total: result.total,
                      domainBreakdown: result.byDomain,
                    };
                    setSaved((s) => {
                      const missedSet = new Set(s.missedIds ?? []);
                      result.answeredIds.forEach((id) => missedSet.delete(id));
                      result.missed.forEach((q) => missedSet.add(q.id));
                      return {
                        ...s,
                        ...recordActivity(s),
                        scores: [...s.scores, result.percent],
                        scoreHistory: [...(s.scoreHistory ?? []), entry],
                        missedIds: Array.from(missedSet),
                      };
                    });
                  }}
                  onRestart={() => setMockSession((x) => x + 1)}
                  onReviewTopic={(value: string) => {
                    setTopic(value);
                    switchPage('Notes');
                  }}
                />
              ) : (
                <>
                  <div className="headerrow">
                    <div>
                      <div className="eyebrow">{meta.code} Timed Simulation · Original Practice Bank</div>
                      <h1 className="title">Mock Exam</h1>
                      <p className="subtitle">
                        {meta.mockQuestionCount} weighted questions across {meta.mockDurationMinutes} minutes. Passing score target: {meta.passingScore} / 1000.
                      </p>
                    </div>
                  </div>
                  <div className="card" style={{ maxWidth: 760 }}>
                    <div className="section-head">
                      <h2 className="section-title">Timed simulation · {meta.mockDurationMinutes} minutes</h2>
                      <span className="time">
                        {meta.mockQuestionCount} of {questions.length} questions
                      </span>
                    </div>
                    <p className="subtitle" style={{ fontSize: 13 }}>
                      Draws {meta.domainMix.join(' / ')} items across D1 / D2 / D3. Flag uncertain questions, jump freely across the question map, and review domain-by-domain results after submitting.
                    </p>
                    <div className="grid stats" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))', marginTop: 18 }}>
                      {domains.map((d, i) => (
                        <div key={d.id}>
                          <div className="stat-label">
                            {d.id} · {d.weight}
                          </div>
                          <div className="stat-value" style={{ fontSize: 18 }}>
                            {meta.domainMix[i]} / {questions.filter((q) => q.domain === d.id).length}
                          </div>
                          <div className="stat-note">drawn from bank</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                      <button
                        className="btn btn-primary"
                        onClick={() => {
                          setMockActive(true);
                          setMockSession((x) => x + 1);
                        }}
                      >
                        Start {meta.mockDurationMinutes}-minute simulation →
                      </button>
                      <a href={meta.examPageUrl} target="_blank" rel="noreferrer" className="textlink">
                        Official {meta.code} exam page ↗
                      </a>
                    </div>
                  </div>
                </>
              ))}

            {page === 'Progress & Analytics' && (
              <ProgressAnalyticsView
                meta={meta}
                domains={domains}
                studyPlan={studyPlan}
                saved={saved}
                today={today}
                recent14Days={recent14Days}
                activitySet={activitySet}
                missedQuestions={missedQuestions}
                importError={importError}
                onChangeExamDate={(date) =>
                  setSaved((s) => ({ ...s, examDate: date, planDates: rescheduleRemaining(studyPlan, date, today, s.done, s.planDates) }))
                }
                onChangeHours={(hours) => setSaved((s) => ({ ...s, hours }))}
                onClearMissed={clearMissedId}
                onOpenNotes={(t) => {
                  setTopic(t);
                  switchPage('Notes');
                }}
                onOpenBank={() => switchPage('Question Bank')}
                onExport={exportProgress}
                onImport={importProgress}
                onClear={clearProgress}
              />
            )}

            {page === 'Resources' && (
              <ResourcesPage
                cert={cert}
                onStart={() => {
                  setTopic(meta.beginnerTopic);
                  setPage('Notes');
                }}
              />
            )}

            <footer className="footer">
              <strong>Meridian Data Academy</strong> ({meta.code}) is an independent preparation workspace, not affiliated with Microsoft. Confirm the latest skills outline and exam details on Microsoft Learn. Progress saves locally in this browser per certification.
              <br />
              Color architecture derived from Sanzō Wada’s <em>A Dictionary of Color Combinations, Vol. 2</em>,{' '}
              <a href="https://www.haishokusokan.com/palettes/v2/174" target="_blank" rel="noreferrer">
                Palette II-174 (Dusky Green, Cossack Green, White)
              </a>{' '}
              via Haishoku Sōkan.
            </footer>
          </div>
        </main>
      </div>
      {toast && (
        <div role="status" className="toast">
          {toast}
        </div>
      )}
    </div>
  );
}

function QuestionBankView({
  cert,
  missedIds,
  onAnswer,
  onOpenNotes,
}: {
  cert: CertConfig;
  missedIds: string[];
  bookmarked: string[];
  onAnswer: (q: Question, isCorrect: boolean) => void;
  onOpenNotes: (topic: string) => void;
}) {
  const { meta, questions } = cert;
  const [domainFilter, setDomainFilter] = useState<'ALL' | 'D1' | 'D2' | 'D3'>('ALL');
  const [diffFilter, setDiffFilter] = useState<'ALL' | 'Core' | 'Applied'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'MISSED'>('ALL');
  const [query, setQuery] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [limit, setLimit] = useState(25);

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return questions.filter((item) => {
      if (domainFilter !== 'ALL' && item.domain !== domainFilter) return false;
      if (diffFilter !== 'ALL' && item.difficulty !== diffFilter) return false;
      if (statusFilter === 'MISSED' && !missedIds.includes(item.id)) return false;
      if (qLower) {
        const hay = `${item.topic} ${item.question} ${item.explanation}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [questions, domainFilter, diffFilter, statusFilter, query, missedIds]);

  const visible = filtered.slice(0, limit);

  return (
    <>
      <div className="headerrow">
        <div>
          <div className="eyebrow">Question Bank · {meta.code}</div>
          <h1 className="title">Practice by topic & domain</h1>
          <p className="subtitle">
            {questions.length} original {meta.code} scenario questions. Filter by domain, difficulty, or missed items and verify your reasoning inline.
          </p>
        </div>
        <div className="meta-line">
          <span>
            Showing {visible.length} of {filtered.length} matching
          </span>
          <span aria-hidden="true">·</span>
          <span>{missedIds.length} in review queue</span>
        </div>
      </div>

      <div className="toolbar">
        <input
          className="search"
          placeholder="Search questions or topics…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLimit(25);
          }}
        />
        <div className="segmented" role="group" aria-label="Filter by domain">
          {(['ALL', 'D1', 'D2', 'D3'] as const).map((d) => (
            <button
              key={d}
              className={`seg-btn ${domainFilter === d ? 'active' : ''}`}
              onClick={() => {
                setDomainFilter(d);
                setLimit(25);
              }}
            >
              {d === 'ALL' ? 'All' : d}
            </button>
          ))}
        </div>
        <div className="segmented" role="group" aria-label="Filter by difficulty">
          {(['ALL', 'Core', 'Applied'] as const).map((d) => (
            <button key={d} className={`seg-btn ${diffFilter === d ? 'active' : ''}`} onClick={() => setDiffFilter(d)}>
              {d === 'ALL' ? 'All levels' : d}
            </button>
          ))}
        </div>
        <div className="segmented" role="group" aria-label="Filter by review status">
          <button className={`seg-btn ${statusFilter === 'ALL' ? 'active' : ''}`} onClick={() => setStatusFilter('ALL')}>
            All ({questions.length})
          </button>
          <button className={`seg-btn ${statusFilter === 'MISSED' ? 'active' : ''}`} onClick={() => setStatusFilter('MISSED')}>
            Missed ({missedIds.length})
          </button>
        </div>
      </div>

      {!visible.length ? (
        <div className="card empty">
          <h2 className="empty-title">
            {statusFilter === 'MISSED' && missedIds.length === 0 ? 'Your review queue is clear' : 'No questions match your current filters'}
          </h2>
          <p className="subtitle" style={{ margin: '0 auto 14px' }}>
            {statusFilter === 'MISSED' && missedIds.length === 0
              ? 'Questions missed in quizzes or mock exams appear here automatically until answered correctly.'
              : 'Reset filters to browse all scenario items.'}
          </p>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setDomainFilter('ALL');
              setDiffFilter('ALL');
              setStatusFilter('ALL');
              setQuery('');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid" style={{ gap: 14 }}>
          {visible.map((item) => {
            const picked = answers[item.id];
            const isChecked = Boolean(checked[item.id]);
            const isMissed = missedIds.includes(item.id);
            const isCorrect = isChecked && picked === item.answer;
            return (
              <article className="card" key={item.id}>
                <div className="quiz-top">
                  <span>
                    {item.domain} · {item.topic} · {item.difficulty}
                    {isMissed ? ' · Needs review' : ''}
                  </span>
                  <button className="textlink" onClick={() => onOpenNotes(item.topic)}>
                    Study notes →
                  </button>
                </div>
                <div className="question" style={{ fontSize: 15, margin: '10px 0 12px' }}>
                  {item.question}
                </div>
                {item.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`option ${picked === idx ? 'selected' : ''} ${isChecked && idx === item.answer ? 'correct' : ''} ${
                      isChecked && picked === idx && idx !== item.answer ? 'wrong' : ''
                    }`}
                    style={{ width: '100%', textAlign: 'left' }}
                    onClick={() => !isChecked && setAnswers((a) => ({ ...a, [item.id]: idx }))}
                  >
                    <span style={{ fontWeight: 700, minWidth: 16 }}>{String.fromCharCode(65 + idx)}</span>
                    <span>{opt}</span>
                  </button>
                ))}
                {isChecked && (
                  <div className={`feedback ${isCorrect ? 'is-correct' : ''}`}>
                    <strong>{isCorrect ? 'Correct.' : 'Review this distinction.'}</strong>
                    <br />
                    {item.explanation}
                    <div style={{ marginTop: 8 }}>
                      <a href={item.docsUrl} target="_blank" rel="noreferrer" className="textlink">
                        Microsoft Learn reference ↗
                      </a>
                    </div>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                  <span className="stat-note tabular">{item.id}</span>
                  {!isChecked ? (
                    <button
                      className="btn btn-primary"
                      disabled={picked === undefined}
                      onClick={() => {
                        setChecked((c) => ({ ...c, [item.id]: true }));
                        onAnswer(item, picked === item.answer);
                      }}
                    >
                      Check answer
                    </button>
                  ) : (
                    <button
                      className="btn btn-secondary"
                      onClick={() => {
                        setChecked((c) => ({ ...c, [item.id]: false }));
                        setAnswers((a) => {
                          const next = { ...a };
                          delete next[item.id];
                          return next;
                        });
                      }}
                    >
                      Try again
                    </button>
                  )}
                </div>
              </article>
            );
          })}
          {filtered.length > visible.length && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
              <button className="btn btn-secondary" onClick={() => setLimit((x) => x + 25)}>
                Show 25 more ({filtered.length - visible.length} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}

function ProgressAnalyticsView({
  meta,
  domains,
  studyPlan,
  saved,
  today,
  recent14Days,
  activitySet,
  missedQuestions,
  importError,
  onChangeExamDate,
  onChangeHours,
  onClearMissed,
  onOpenNotes,
  onOpenBank,
  onExport,
  onImport,
  onClear,
}: {
  meta: CertificationMeta;
  domains: Domain[];
  studyPlan: StudyDay[];
  saved: SavedProgress;
  today: string;
  recent14Days: string[];
  activitySet: Set<string>;
  missedQuestions: Question[];
  importError: string;
  onChangeExamDate: (date: string) => void;
  onChangeHours: (hours: number) => void;
  onClearMissed: (id: string) => void;
  onOpenNotes: (topic: string) => void;
  onOpenBank: () => void;
  onExport: () => void;
  onImport: (file: File) => void;
  onClear: () => void;
}) {
  const [confirmClear, setConfirmClear] = useState(false);
  const [dateWarning, setDateWarning] = useState('');
  const history = saved.scoreHistory ?? [];
  const domainAccuracy = useMemo(() => computeDomainReadiness(domains, studyPlan, saved), [domains, studyPlan, saved]);

  return (
    <>
      <div className="headerrow">
        <div>
          <div className="eyebrow">Progress & Analytics · {meta.code}</div>
          <h1 className="title">Readiness analytics & settings</h1>
          <p className="subtitle">Saved independently in this browser for {meta.code}. Export JSON anytime to back up or move devices.</p>
        </div>
        <button className="btn btn-secondary" onClick={onExport}>
          ↓ Export JSON
        </button>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="section-head">
          <h2 className="section-title">Exam schedule settings</h2>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(200px,260px))' }}>
          <label className="stat-label" style={{ display: 'grid', gap: 6 }}>
            Target exam date
            <input
              type="date"
              className="search"
              value={saved.examDate}
              min={today}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) return;
                if (val < today) {
                  setDateWarning('Choose today or a future date to reschedule unfinished sessions.');
                  return;
                }
                setDateWarning('');
                onChangeExamDate(val);
              }}
            />
          </label>
          <label className="stat-label" style={{ display: 'grid', gap: 6 }}>
            Daily study hours
            <input
              type="number"
              min="0.5"
              max="8"
              step="0.5"
              className="search"
              value={saved.hours}
              onChange={(e) => onChangeHours(Math.min(8, Math.max(0.5, Number(e.target.value) || 0.5)))}
            />
          </label>
        </div>
        {dateWarning && (
          <div className="callout-surface error" role="alert" style={{ marginBottom: 0 }}>
            {dateWarning}
          </div>
        )}
        <p className="plan-meta" style={{ marginTop: 10 }}>
          Changing your exam date automatically redistributes unfinished sessions before exam day.
        </p>
      </div>

      <div className="grid dash-grid" style={{ marginBottom: 16 }}>
        <section className="card">
          <h2 className="section-title" style={{ marginBottom: 12 }}>
            Domain progress & accuracy matrix
          </h2>
          <DomainReadinessChart items={domainAccuracy} />
          <div style={{ marginTop: 18, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            {domainAccuracy.map((d) => (
              <div key={d.id} className="domain-row">
                <div className="domain-line">
                  <span className="domain-name">
                    {d.id} · {d.title}
                  </span>
                  <span className="domain-pct">
                    Plan {d.planPct}% · Skills {d.skillPct}% {d.accuracyPct !== null ? `· Accuracy ${d.accuracyPct}% (${d.correct}/${d.total})` : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 18, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            <div className="stat-label">14-day study consistency ({saved.streak} day streak)</div>
            <div className="calendar-strip">
              {recent14Days.map((d) => (
                <div className="cal-day" key={d}>
                  <div>{d.slice(8)}</div>
                  <div className={`cal-dot ${activitySet.has(d) ? 'on' : ''}`} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="card">
          <h2 className="section-title" style={{ marginBottom: 12 }}>
            Assessment score trajectory
          </h2>
          <ScoreTrajectoryChart history={history} scores={saved.scores} />
          <div style={{ marginTop: 16 }}>
            <h3 className="stat-label" style={{ margin: '0 0 8px' }}>
              Recent recorded attempts
            </h3>
            {history.length ? (
              history
                .slice(-6)
                .reverse()
                .map((entry, i) => (
                  <div className="plan-item" key={`${entry.date}-${i}`}>
                    <div className="plan-copy">
                      <div className="plan-title">{entry.mode === 'mock' ? 'Mock Exam' : entry.mode === 'daily' ? 'Daily Quiz' : 'Question Bank'}</div>
                      <div className="plan-meta tabular">
                        {displayDate(entry.date)} · {entry.correct}/{entry.total} correct
                      </div>
                    </div>
                    <strong className="tabular">{entry.percent}%</strong>
                  </div>
                ))
            ) : saved.scores.length ? (
              saved.scores
                .slice(-6)
                .reverse()
                .map((x, i) => (
                  <div className="plan-item" key={i}>
                    <div className="plan-copy">Practice session {saved.scores.length - i}</div>
                    <strong className="tabular">{x}%</strong>
                  </div>
                ))
            ) : null}
          </div>
        </section>
      </div>

      <section className="card" style={{ marginBottom: 16 }}>
        <div className="section-head">
          <div>
            <h2 className="section-title">Missed questions review queue ({missedQuestions.length})</h2>
            <p className="plan-meta">Questions missed in Daily Quiz, Mock Exam, or Question Bank appear here until answered correctly.</p>
          </div>
          {missedQuestions.length > 0 && (
            <button className="btn btn-secondary" onClick={onOpenBank}>
              Practice missed in Bank →
            </button>
          )}
        </div>
        {missedQuestions.length ? (
          missedQuestions.slice(0, 8).map((q) => (
            <div className="plan-item" key={q.id}>
              <div className="plan-copy">
                <div className="plan-title">
                  {q.domain} · {q.topic}
                </div>
                <div className="plan-meta">{q.question}</div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <button className="textlink" onClick={() => onOpenNotes(q.topic)}>
                  Notes →
                </button>
                <button className="textlink" onClick={() => onClearMissed(q.id)}>
                  Dismiss
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="subtitle" style={{ fontSize: 13 }}>
            No missed questions in your queue right now.
          </p>
        )}
      </section>

      <div className="card">
        <div className="section-head">
          <h2 className="section-title">Backup & reset ({meta.code})</h2>
          <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>
            ↑ Import JSON
            <input type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => e.target.files?.[0] && onImport(e.target.files[0])} />
          </label>
        </div>
        {importError && (
          <div className="callout-surface error" role="alert">
            <strong>Import failed:</strong> {importError}
          </div>
        )}
        <p className="subtitle" style={{ fontSize: 13, marginBottom: 14 }}>
          Export a JSON snapshot to move your {meta.code} progress between browsers, or clear local data for this track.
        </p>
        {!confirmClear ? (
          <button className="btn btn-danger" onClick={() => setConfirmClear(true)}>
            Reset {meta.code} progress
          </button>
        ) : (
          <div className="callout-surface" style={{ margin: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span>Clear all saved {meta.code} sessions, syllabus checkmarks, and quiz scores on this device?</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setConfirmClear(false);
                  onClear();
                }}
              >
                Confirm reset
              </button>
              <button className="btn btn-secondary" onClick={() => setConfirmClear(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function DP700LabsView({
  studyPlan,
  modules,
  done,
  toggleDay,
  onOpenNotes,
  onOpenResources,
}: {
  studyPlan: StudyDay[];
  modules: FabricModuleRef[];
  done: string[];
  toggleDay: (day: number) => void;
  onOpenNotes: (topic: string) => void;
  onOpenResources: () => void;
}) {
  const [domainFilter, setDomainFilter] = useState<'ALL' | 'D1' | 'D2' | 'D3'>('ALL');
  const [query, setQuery] = useState('');
  const labs = studyPlan
    .filter((d) => domainFilter === 'ALL' || d.domain === domainFilter)
    .filter((d) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return d.lab.toLowerCase().includes(q) || d.title.toLowerCase().includes(q) || d.topics.some((t) => t.toLowerCase().includes(q));
    });
  const completedCount = studyPlan.filter((d) => done.includes(String(d.day))).length;

  return (
    <>
      <div className="headerrow">
        <div>
          <div className="eyebrow">Fabric Hands-On Labs · DP-700</div>
          <h1 className="title">Labs & Projects</h1>
          <p className="subtitle">
            30 applied Microsoft Fabric exercises across OneLake, Lakehouse, Warehouse, Eventhouse, Eventstream, Spark, and CI/CD.
          </p>
        </div>
        <button className="btn btn-secondary" onClick={onOpenResources}>
          Official DP-700 modules ↗
        </button>
      </div>

      {modules.length > 0 && (
        <section className="card" style={{ marginBottom: 18 }}>
          <div className="section-head">
            <h2 className="section-title">13 Fabric module tracks</h2>
            <span className="time">
              {completedCount}/{studyPlan.length} applied labs done
            </span>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 10 }}>
            {modules.map((m) => (
              <div key={m.id} className="callout-surface" style={{ margin: 0 }}>
                <div className="eyebrow">
                  {m.id.toUpperCase()} · {m.domain === '0' ? 'Prerequisite' : `Domain ${m.domain}`}
                </div>
                <div className="plan-title" style={{ margin: '4px 0' }}>
                  {m.title}
                </div>
                <div className="plan-meta">{m.summary}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="toolbar">
        <input className="search" placeholder="Filter Fabric labs by exercise or topic…" value={query} onChange={(e) => setQuery(e.target.value)} />
        <div className="segmented" role="group" aria-label="Filter Fabric labs by domain">
          {(['ALL', 'D1', 'D2', 'D3'] as const).map((d) => (
            <button key={d} className={`seg-btn ${domainFilter === d ? 'active' : ''}`} onClick={() => setDomainFilter(d)}>
              {d === 'ALL' ? 'All domains' : d}
            </button>
          ))}
        </div>
      </div>

      {labs.length === 0 ? (
        <div className="card empty">
          <h2 className="empty-title">No Fabric labs match your filter</h2>
          <p className="subtitle" style={{ margin: '0 auto 14px' }}>
            Clear the search query or switch back to all domains to browse all 30 applied labs.
          </p>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setQuery('');
              setDomainFilter('ALL');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid" style={{ gap: 10 }}>
          {labs.map((d) => {
            const isDone = done.includes(String(d.day));
            return (
              <section className="card" key={d.day} style={{ padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <button aria-label={`Mark Day ${d.day} lab complete`} className={`plan-check ${isDone ? 'done' : ''}`} onClick={() => toggleDay(d.day)}>
                  {isDone ? '✓' : ''}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="meta-line">
                    <span>Day {String(d.day).padStart(2, '0')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{d.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span>{d.title}</span>
                  </div>
                  <div className="plan-title" style={{ marginTop: 4 }}>
                    {d.lab}
                  </div>
                  <div className="plan-meta">Covers: {d.topics.join(' · ')}</div>
                </div>
                <button className="textlink" onClick={() => onOpenNotes(d.topics[0])}>
                  Open notes →
                </button>
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}

function ResourcesPage({ cert, onStart }: { cert: CertConfig; onStart: () => void }) {
  const { meta, resourcePaths: paths, videos, learningSteps } = cert;
  return (
    <>
      <div className="headerrow">
        <div>
          <div className="eyebrow">Curated Learning Library · {meta.code}</div>
          <h1 className="title">Official Paths & References</h1>
          <p className="subtitle">
            Start with the foundations, then follow the official {meta.code} Microsoft Learn paths. Links verified {meta.syllabusCheckedDate}.
          </p>
        </div>
        <a className="btn btn-secondary" href={meta.studyGuideUrl} target="_blank" rel="noreferrer">
          Official exam skills ↗
        </a>
      </div>

      <section className="card" style={{ marginBottom: 16 }}>
        <div className="section-head">
          <div>
            <h2 className="section-title">Recommended learning sequence</h2>
            <div className="plan-meta">Follow this order rather than jumping straight into advanced topics.</div>
          </div>
          <button className="btn btn-primary" onClick={onStart}>
            Start foundation notes →
          </button>
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))' }}>
          {learningSteps.map((x) => (
            <div key={x[0]} className="callout-surface" style={{ margin: 0 }}>
              <div className="eyebrow">Step {x[0]}</div>
              <div className="plan-title" style={{ margin: '4px 0' }}>
                {x[1]}
              </div>
              <div className="plan-meta">{x[2]}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="card callout-surface accent" style={{ marginBottom: 20, marginTop: 0 }}>
        <div className="eyebrow">Official Microsoft Assessment</div>
        <h2 className="section-title" style={{ fontSize: 18, margin: '6px 0' }}>
          Microsoft {meta.code} Practice Assessment
        </h2>
        <p className="plan-meta" style={{ maxWidth: '68ch' }}>
          {meta.practiceAssessmentNote}
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
          <a className="btn btn-primary" href={meta.practiceAssessmentUrl} target="_blank" rel="noreferrer">
            Open official practice assessment ↗
          </a>
          <a className="btn btn-secondary" href={meta.examSandboxUrl} target="_blank" rel="noreferrer">
            Exam interface sandbox ↗
          </a>
        </div>
      </section>

      <h2 className="section-title" style={{ fontSize: 19, margin: '22px 0 12px' }}>
        Microsoft Learn Paths
      </h2>
      {paths.map((p) => (
        <section className="card" key={p.d} style={{ marginBottom: 12 }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">{p.d}</div>
              <div className="section-title">{p.title}</div>
              <div className="plan-meta">{p.time}</div>
            </div>
            <a className="textlink" href={p.url} target="_blank" rel="noreferrer">
              Open path ↗
            </a>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))' }}>
            {p.modules.map(([name, url], i) => (
              <a key={url} href={url} target="_blank" rel="noreferrer" className="domain-toggle" style={{ padding: 12 }}>
                <span className="domain-letter" style={{ width: 28, height: 28, fontSize: 11 }}>
                  {i + 1}
                </span>
                <span className="domain-text">
                  <strong>{name}</strong>
                  <small>Microsoft Learn module</small>
                </span>
                <span style={{ color: 'var(--dusky-green-text)' }}>↗</span>
              </a>
            ))}
          </div>
        </section>
      ))}

      <section className="card" style={{ marginTop: 20 }}>
        <h2 className="section-title" style={{ fontSize: 19, marginBottom: 4 }}>
          Curated video courses
        </h2>
        <p className="subtitle" style={{ fontSize: 13, marginBottom: 14 }}>
          Official Microsoft series and community walkthroughs. Always verify syntax against Microsoft Learn.
        </p>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
          {videos.map((v) => (
            <a key={v.label} href={v.url} target="_blank" rel="noreferrer" className="callout-surface" style={{ margin: 0, display: 'block' }}>
              <div className="meta-line" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                <span>{v.tag}</span>
                <span style={{ color: 'var(--dusky-green-text)' }}>↗</span>
              </div>
              <div className="plan-title">{v.label}</div>
              <div className="plan-meta">{v.by}</div>
              <p className="plan-meta">{v.note}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

function NotesPage({ cert, topic, setTopic, search, setSearch, understood, toggle, bookmarked, setSaved, onQuiz, onOpenLab }: any) {
  const { meta, domains, studyPlan, questions, lessonCatalog } = cert as CertConfig;
  const isDP700 = meta.id === 'dp700';
  const [copied, setCopied] = useState(false);
  const hasRelationalLab = !isDP700 && /tables, data types|relational design|keys and constraints|primary key|foreign key|constraints/i.test(topic);
  const extraTopics = isDP700
    ? [meta.defaultTopic]
    : ['Tables, data types and indexes', 'Database constraints', 'Stored procedures', 'RLS', 'Query Store', 'Vector search', 'Hybrid search', 'RAG'];
  const all = Array.from(new Set([...studyPlan.flatMap((d) => d.topics), ...domains.flatMap((d) => d.groups.flatMap((g) => g.skills)), ...extraTopics]));
  const filtered = all.filter((t) => t.toLowerCase().includes(search.toLowerCase()));
  const baseLesson = lessonCatalog.find((l) => l.match.test(topic));
  const relatedQuestion = findRelatedPractice(topic, domains, studyPlan, questions);
  const focused = !isDP700 ? skillGuides[topic] : undefined;
  const lesson: Lesson | undefined = focused
    ? {
        key: topic,
        match: /^$/,
        title: topic,
        level: `Dedicated lesson · ${meta.code} measured skill`,
        overview: focused.overview,
        why: focused.why,
        code: focused.code,
        explain: focused.explain,
        trap: focused.trap,
        scenario: focused.scenario,
        cheat: [`Requirement: ${focused.overview}`, `Design choice: ${focused.why}`, `Example: ${focused.explain}`, `Production check: ${focused.trap}`],
        compare: [
          ['When to use', focused.overview, focused.why],
          ['Before production', focused.explain, focused.trap],
        ],
        doc: relatedQuestion ? [relatedQuestion.docsUrl] : baseLesson?.doc ?? [meta.studyGuideUrl],
        selfCheck: { prompt: focused.scenario, answer: `Expected reasoning: ${focused.explain} Production caution: ${focused.trap}` },
      }
    : baseLesson;

  const isKql = isDP700 && /kql|eventhouse|eventstream|stream|window|real-time/i.test(topic);
  const isSpark = isDP700 && /spark|pyspark|lakehouse|delta|onelake|shortcut|optimize/i.test(topic);
  const docs = Array.from(
    new Set([
      ...(lesson?.doc ??
        (relatedQuestion
          ? [relatedQuestion.docsUrl]
          : isDP700
            ? [meta.studyGuideUrl]
            : topic.toLowerCase().includes('json')
              ? ['https://learn.microsoft.com/sql/relational-databases/json/json-data-sql-server']
              : topic.toLowerCase().includes('query') || topic.toLowerCase().includes('performance')
                ? ['https://learn.microsoft.com/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store']
                : ['https://learn.microsoft.com/sql/'])),
      ...(relatedQuestion ? [relatedQuestion.docsUrl] : []),
    ]),
  );
  const isVector = !isDP700 && /vector|embedding|semantic search|hybrid|rag/i.test(topic);
  const isSec = /security|row-level|rls|mask|encrypt|identity|access control/i.test(topic);
  const isQuery = !isDP700 && /query|window|cte|performance/i.test(topic);
  const fallbackCode = isKql
    ? `// KQL tumbling window aggregation in Fabric Eventhouse
TelemetryEvents
| where Timestamp > ago(1h)
| summarize EventCount = count(), AvgLatency = avg(LatencyMs) by DeviceId, bin(Timestamp, 5m)
| order by Timestamp desc`
    : isSpark
      ? `# PySpark Delta Lake optimization in Fabric Lakehouse
spark.sql("OPTIMIZE dbo.orders VORDER")`
      : isDP700
        ? `-- Fabric Data Warehouse T-SQL query
SELECT TOP (100) CustomerKey, COUNT(*) AS OrderCount, SUM(SalesAmount) AS TotalSales
FROM dbo.FactSales
GROUP BY CustomerKey
ORDER BY TotalSales DESC;`
        : isVector
          ? `-- Exact nearest-neighbor ranking
SELECT TOP (5) DocumentId,
       VECTOR_DISTANCE('cosine', Embedding, @queryVector) AS distance
FROM dbo.DocumentChunks
ORDER BY distance;`
          : isSec
            ? `-- Row-Level Security predicate
CREATE FUNCTION Security.fn_tenantPredicate(@TenantId int)
RETURNS TABLE WITH SCHEMABINDING AS
RETURN SELECT 1 AS allowed
WHERE @TenantId = CONVERT(int, SESSION_CONTEXT(N'tenant_id'));`
            : isQuery
              ? `WITH RankedSales AS (
  SELECT CustomerId, OrderDate, Amount,
         SUM(Amount) OVER (
           PARTITION BY CustomerId
           ORDER BY OrderDate
           ROWS UNBOUNDED PRECEDING
         ) AS RunningTotal
  FROM dbo.Sales
)
SELECT * FROM RankedSales;`
              : `-- Enforce data invariants in schema
CREATE TABLE dbo.Booking (
  BookingId int PRIMARY KEY,
  StartsAt datetime2 NOT NULL,
  EndsAt datetime2 NOT NULL,
  CONSTRAINT CK_Booking_Time CHECK (EndsAt > StartsAt)
);`;
  const code = lesson?.code ?? fallbackCode;
  const selfCheck =
    lesson?.selfCheck ?? {
      prompt: `In your own words, what requirement does “${topic}” help solve, and what would you verify before using it in production?`,
      answer: `Start from the workload and required guarantee, then verify exact syntax, permissions, and feature availability for the ${isDP700 ? 'Microsoft Fabric item' : 'SQL product and version'} you will deploy.`,
    };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <>
      <div className="headerrow">
        <div>
          <div className="eyebrow">Study Notes · {meta.code}</div>
          <h1 className="title">{lesson?.title ?? topic}</h1>
          <p className="subtitle">{lesson?.level ?? `${meta.code} measured skill`}</p>
        </div>
        <button
          className="btn btn-secondary"
          onClick={() =>
            setSaved((s: any) => ({
              ...s,
              bookmarked: s.bookmarked.includes(topic) ? s.bookmarked.filter((x: string) => x !== topic) : [...s.bookmarked, topic],
            }))
          }
        >
          {bookmarked.includes(topic) ? '★ Bookmarked' : '☆ Bookmark'}
        </button>
      </div>
      <div className="toolbar">
        <input className="search" placeholder="Search notes and skills…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <span className="time" style={{ marginLeft: 'auto' }}>
          {filtered.length} of {all.length} topics
        </span>
      </div>
      {focused && (
        <section className="card" style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div>
            <div className="eyebrow">Related hands-on lab</div>
            <strong>{hasRelationalLab ? 'Build a relational order database' : `Practice ${topic}`}</strong>
            <p className="plan-meta">
              {hasRelationalLab
                ? 'Practice tables, keys, relationships, constraints, indexes, and joins.'
                : 'Open the topic workspace for setup, guided steps, exercises, and knowledge check.'}
            </p>
          </div>
          <button className="btn btn-secondary" onClick={() => onOpenLab(topic)}>
            Open lab →
          </button>
        </section>
      )}
      <div className="note-layout">
        <nav className="note-nav" aria-label="Topics">
          {filtered.length === 0 ? (
            <div className="callout-surface" style={{ margin: 0 }}>
              <p className="plan-meta" style={{ margin: '0 0 8px' }}>
                No notes match “{search}”.
              </p>
              <button className="textlink" onClick={() => setSearch('')}>
                Reset filter
              </button>
            </div>
          ) : (
            filtered.map((t) => (
              <button key={t} className={`note-link ${topic === t ? 'selected' : ''}`} onClick={() => setTopic(t)}>
                {t}
              </button>
            ))
          )}
        </nav>
        <article className="note-content">
          <div className="card note-card">
            <div className="eyebrow">Concept overview</div>
            <h2>{topic}</h2>
            <p>
              {lesson?.overview ??
                `${topic} is a skill in the ${meta.code} outline. Identify the workload requirement first, then connect the feature to its behavioral guarantee.`}
            </p>
            <h3>Why it matters</h3>
            <p>
              {lesson?.why ??
                `Determine what must be true, who owns the data contract, and which ${isDP700 ? 'Microsoft Fabric engine' : 'SQL product/version'} runs the workload.`}
            </p>
            <div className="codebox">
              <button className="codecopy" onClick={copy}>
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
              <pre>{code}</pre>
            </div>
            <h3>Code walkthrough</h3>
            <p>{lesson?.explain ?? 'Trace the data source, transformation or predicate boundary, and target write semantics.'}</p>
          </div>

          <div className="card note-card">
            <h2>{focused ? 'Design tradeoffs' : 'When similar options compete'}</h2>
            <div className="tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>Option / Need</th>
                    <th>Approach</th>
                    <th>Best Fit</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    lesson?.compare ?? [
                      ['Lakehouse', 'Spark + Files/Tables', 'Medallion engineering and unstructured data'],
                      ['Data Warehouse', 'Full T-SQL DML/DDL', 'Enterprise dimensional models'],
                      ['Eventhouse', 'KQL streaming index', 'High-velocity logs and telemetry'],
                    ]
                  ).map((r: string[], i: number) => (
                    <tr key={i}>
                      {r.map((c) => (
                        <td key={c}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <SkillCheck question={relatedQuestion} onQuiz={onQuiz} />

          <div className="card note-card">
            <h2>Exam traps & scenario</h2>
            <ul>
              <li>{lesson?.trap ?? 'Map requirements to guaranteed system behavior rather than guessing by feature name.'}</li>
              <li>
                {isDP700
                  ? 'Verify Fabric item boundaries: Lakehouse SQL analytics endpoints are read-only, while Data Warehouse supports full T-SQL writes.'
                  : 'Check SQL platform and version boundaries across SQL Server 2025, Azure SQL, and Fabric SQL.'}
              </li>
              <li>Separate security and correctness guarantees from performance tuning.</li>
            </ul>
            <h3>Scenario check</h3>
            <p>{lesson?.scenario ?? `Apply ${topic.toLowerCase()} in production by verifying platform limits, permissions, and cost tradeoffs.`}</p>
            <details className="self-check">
              <summary>Try it yourself · reveal explanation</summary>
              <p>
                <strong>{selfCheck.prompt}</strong>
              </p>
              <p>{selfCheck.answer}</p>
            </details>
          </div>

          <div className="card note-card">
            <h2>Quick recap</h2>
            <ul>
              {(
                lesson?.cheat ?? [
                  'Start from the workload requirement before picking a service.',
                  'Verify security and governance boundaries.',
                  'Confirm platform limits in official Microsoft Learn docs.',
                ]
              ).map((x: string) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: 14, marginTop: 10 }}>
              <div>
                <div className="plan-title">Does this feel clear?</div>
                <div className="plan-meta">Mark understood to update your Syllabus progress.</div>
              </div>
              <button className={`btn ${understood.includes(topic) ? 'btn-primary' : 'btn-secondary'}`} onClick={toggle}>
                {understood.includes(topic) ? '✓ Understood' : 'Mark as understood'}
              </button>
            </div>
          </div>

          <div className="card note-card">
            <h2>Official Microsoft Learn references</h2>
            <ul>
              {docs.map((d: string) => (
                <li key={d}>
                  <a href={d} target="_blank" rel="noreferrer" className="textlink">
                    {d.replace('https://learn.microsoft.com/', 'Microsoft Learn · ')} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </>
  );
}

function SkillCheck({ question, onQuiz }: { question: Question | null; onQuiz: () => void }) {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    setChoice(null);
    setChecked(false);
  }, [question?.id]);
  if (!question)
    return (
      <section className="card note-card">
        <h2>Practice this skill</h2>
        <p>Start the Daily Quiz for a randomized practice check from today’s domain.</p>
        <button className="btn btn-secondary" onClick={onQuiz}>
          Open Daily Quiz →
        </button>
      </section>
    );
  const isCorrect = checked && choice === question.answer;
  return (
    <section className="card note-card">
      <div className="eyebrow">Worked scenario · {question.topic}</div>
      <h2 style={{ marginTop: 6 }}>Check your understanding</h2>
      <p className="question">{question.question}</p>
      <fieldset className="skill-check-options">
        <legend className="sr-only">Choose the best answer</legend>
        {question.options.map((option, i) => (
          <label
            key={i}
            className={`option ${choice === i ? 'selected' : ''} ${checked && i === question.answer ? 'correct' : ''} ${
              checked && choice === i && i !== question.answer ? 'wrong' : ''
            }`}
          >
            <input type="radio" name={`skill-${question.id}`} checked={choice === i} onChange={() => !checked && setChoice(i)} />
            <span>{String.fromCharCode(65 + i)}</span>
            <span>{option}</span>
          </label>
        ))}
      </fieldset>
      {checked && (
        <div className={`feedback ${isCorrect ? 'is-correct' : ''}`} aria-live="polite">
          <strong>{isCorrect ? 'Correct.' : 'Review the distinction.'}</strong>
          <br />
          {question.explanation}
          <div style={{ marginTop: 8 }}>
            <a href={question.docsUrl} target="_blank" rel="noreferrer" className="textlink">
              Read Microsoft Learn reference ↗
            </a>
          </div>
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
        <span className="stat-note">Select an option to check your reasoning.</span>
        <button className="btn btn-primary" disabled={choice === null} onClick={() => setChecked(true)}>
          {checked ? 'Answer reviewed' : 'Check answer'}
        </button>
      </div>
    </section>
  );
}

function QuizPage({ title, subtitle, qList, qIndex, choice, setChoice, showAnswer, finish, next, currentQ, score, total, reset }: any) {
  const isCorrect = showAnswer && choice === currentQ.answer;
  return (
    <>
      <div className="headerrow">
        <div>
          <div className="eyebrow">Practice · Original Scenarios</div>
          <h1 className="title">{title}</h1>
          <p className="subtitle">{subtitle}</p>
        </div>
        <button className="btn btn-secondary" onClick={reset}>
          ↻ Restart
        </button>
      </div>
      <div className="card" style={{ maxWidth: 780, margin: 'auto' }}>
        <div className="quiz-top">
          <span>
            Question {qIndex + 1} of {total}
          </span>
          <span>
            {currentQ.domain} · {currentQ.topic}
          </span>
        </div>
        <div className="mock-progress">
          {qList.map((_: any, i: number) => (
            <i key={i} className={i <= qIndex ? 'done' : ''} />
          ))}
        </div>
        <div className="question">{currentQ.question}</div>
        {currentQ.options.map((o: string, i: number) => (
          <button
            key={i}
            className={`option ${choice === i ? 'selected' : ''} ${showAnswer && i === currentQ.answer ? 'correct' : ''} ${
              showAnswer && choice === i && i !== currentQ.answer ? 'wrong' : ''
            }`}
            onClick={() => !showAnswer && setChoice(i)}
            style={{ width: '100%', textAlign: 'left' }}
          >
            <span style={{ fontWeight: 700, minWidth: 16 }}>{String.fromCharCode(65 + i)}</span>
            <span>{o}</span>
          </button>
        ))}
        {showAnswer && (
          <div className={`feedback ${isCorrect ? 'is-correct' : ''}`}>
            <strong>{isCorrect ? 'That’s right.' : 'Review this distinction.'}</strong>
            <br />
            {currentQ.explanation}
            <div style={{ marginTop: 8 }}>
              <a href={currentQ.docsUrl} target="_blank" rel="noreferrer" className="textlink">
                Open official docs ↗
              </a>
            </div>
          </div>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
          <span className="stat-note tabular">{score} correct so far</span>
          {!showAnswer ? (
            <button className="btn btn-primary" disabled={choice === null} onClick={finish}>
              Check answer
            </button>
          ) : (
            <button className="btn btn-primary" onClick={next}>
              {qIndex + 1 === total ? 'Finish session' : 'Next question →'}
            </button>
          )}
        </div>
      </div>
    </>
  );
}

function MockExamPage({
  domains,
  durationMinutes,
  questions,
  onFinish,
  onRestart,
  onReviewTopic,
}: {
  domains: Domain[];
  durationMinutes: number;
  questions: Question[];
  onFinish: (result: {
    correct: number;
    total: number;
    percent: number;
    byDomain: Record<string, { correct: number; total: number }>;
    missed: Question[];
    answeredIds: string[];
  }) => void;
  onRestart: () => void;
  onReviewTopic: (topic: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [seconds, setSeconds] = useState(durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const finalized = useRef(false);
  const current = questions[index];

  const result = () => {
    const correct = questions.filter((q) => answers[q.id] === q.answer).length;
    const byDomain = Object.fromEntries(
      ['D1', 'D2', 'D3'].map((d) => {
        const items = questions.filter((q) => q.domain === d);
        return [d, { correct: items.filter((q) => answers[q.id] === q.answer).length, total: items.length }];
      }),
    );
    const missed = questions.filter((q) => answers[q.id] !== q.answer);
    const answeredIds = questions.filter((q) => answers[q.id] === q.answer).map((q) => q.id);
    return { correct, total: questions.length, percent: Math.round((correct / questions.length) * 100), byDomain, missed, answeredIds };
  };

  const submit = () => {
    if (finalized.current) return;
    finalized.current = true;
    setSubmitted(true);
    setConfirmSubmit(false);
    onFinish(result());
  };

  useEffect(() => {
    if (submitted || seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds, submitted]);

  useEffect(() => {
    if (seconds === 0 && !submitted) submit();
  }, [seconds, submitted]);

  const time = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  const unansweredCount = questions.length - Object.keys(answers).length;

  if (submitted) {
    const score = result();
    return (
      <>
        <div className="headerrow">
          <div>
            <div className="eyebrow">Simulation complete · Practice accuracy</div>
            <h1 className="title">Mock Exam Results</h1>
            <p className="subtitle tabular">
              {score.correct} of {questions.length} correct · {score.percent}% accuracy
            </p>
          </div>
          <button className="btn btn-primary" onClick={onRestart}>
            Start new simulation
          </button>
        </div>
        <div className="grid stats" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))' }}>
          {domains.map((d) => (
            <section className="card" key={d.id}>
              <div className="stat-label">
                {d.id} · {d.weight}
              </div>
              <div className="stat-value">
                {score.byDomain[d.id].correct}/{score.byDomain[d.id].total}
              </div>
              <div className="stat-note">{d.title}</div>
            </section>
          ))}
        </div>
        <section className="card">
          <h2 className="section-title" style={{ marginBottom: 12 }}>
            Review missed or unanswered items ({score.missed.length})
          </h2>
          {score.missed.length ? (
            score.missed.map((q) => (
              <article className="feedback" key={q.id}>
                <strong>
                  {q.topic} · {answers[q.id] === undefined ? 'Unanswered' : 'Incorrect'}
                </strong>
                <p>{q.question}</p>
                <p>
                  <strong>Correct answer:</strong> {q.options[q.answer]}
                </p>
                <p>{q.explanation}</p>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                  <button className="textlink" onClick={() => onReviewTopic(q.topic)}>
                    Open related notes →
                  </button>
                  <a href={q.docsUrl} target="_blank" rel="noreferrer" className="textlink">
                    Official reference ↗
                  </a>
                </div>
              </article>
            ))
          ) : (
            <p className="subtitle">100% score across all simulated domains. Try another randomized set anytime.</p>
          )}
        </section>
      </>
    );
  }

  return (
    <>
      <div className="headerrow">
        <div>
          <div className="eyebrow">{questions.length} weighted questions</div>
          <h1 className="title">Practice Simulation</h1>
          <p className="subtitle">Navigate across items, flag questions for review, and submit when ready.</p>
        </div>
        <div className="stat-value tabular" style={{ fontSize: 22 }} aria-live="polite">
          {time} remaining
        </div>
      </div>
      <div className="mock-exam-layout">
        <main className="card">
          <div className="quiz-top">
            <span>
              Question {index + 1} of {questions.length}
            </span>
            <span>
              {current.domain} · {current.topic}
            </span>
          </div>
          <div className="question">{current.question}</div>
          <fieldset className="exam-options">
            <legend className="sr-only">Choose one answer</legend>
            {current.options.map((option, i) => (
              <label className={`option ${answers[current.id] === i ? 'selected' : ''}`} key={i}>
                <input type="radio" name={`answer-${current.id}`} checked={answers[current.id] === i} onChange={() => setAnswers((a) => ({ ...a, [current.id]: i }))} />
                <span style={{ fontWeight: 700 }}>{String.fromCharCode(65 + i)}</span>
                <span>{option}</span>
              </label>
            ))}
          </fieldset>
          <div className="exam-controls">
            <button className="btn btn-secondary" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
              ← Previous
            </button>
            <button className="btn btn-secondary" onClick={() => setFlagged((a) => (a.includes(current.id) ? a.filter((x) => x !== current.id) : [...a, current.id]))}>
              {flagged.includes(current.id) ? '★ Flagged' : '☆ Flag for review'}
            </button>
            <button className="btn btn-primary" disabled={index === questions.length - 1} onClick={() => setIndex((i) => i + 1)}>
              Next →
            </button>
          </div>
        </main>
        <aside className="card exam-navigator">
          <h2 className="section-title">Question map</h2>
          <div className="exam-number-grid">
            {questions.map((q, i) => (
              <button
                key={q.id}
                aria-label={`Question ${i + 1}${answers[q.id] !== undefined ? ', answered' : ''}${flagged.includes(q.id) ? ', flagged' : ''}`}
                aria-current={index === i ? 'step' : undefined}
                className={`exam-number ${index === i ? 'current' : ''} ${answers[q.id] !== undefined ? 'answered' : ''} ${flagged.includes(q.id) ? 'flagged' : ''}`}
                onClick={() => setIndex(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <p className="plan-meta tabular">
            {Object.keys(answers).length} answered · {flagged.length} flagged
          </p>
          {!confirmSubmit ? (
            <button
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                if (unansweredCount === 0) submit();
                else setConfirmSubmit(true);
              }}
            >
              Submit simulation
            </button>
          ) : (
            <div className="callout-surface" style={{ margin: '8px 0 0' }}>
              <p className="plan-meta" style={{ margin: '0 0 10px' }}>
                {unansweredCount} question{unansweredCount === 1 ? ' is' : 's are'} still unanswered. Submit anyway?
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={submit}>
                  Confirm
                </button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setConfirmSubmit(false)}>
                  Continue
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
