'use client';

import type { CertId, CertificationMeta, Domain, NavPage, SavedProgress, StudyDay } from '../types';
import { CertComparisonChart } from './AcademyCharts';

export type HubCertSummary = {
  id: CertId;
  meta: CertificationMeta;
  domains: Domain[];
  studyPlan: StudyDay[];
  questionCount: number;
  totalSkills: number;
  understoodCount: number;
  saved: SavedProgress;
  labCompletedCount?: number;
  labTotalCount?: number;
};

function avgScore(scores: number[]): number | null {
  if (!scores.length) return null;
  return Math.round(scores.reduce((sum, n) => sum + n, 0) / scores.length);
}

function displayShortDate(s: string) {
  return new Date(`${s}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function CertificationHub({
  summaries,
  dark,
  onToggleDark,
  onOpenCert,
}: {
  summaries: Record<CertId, HubCertSummary>;
  dark: boolean;
  onToggleDark: () => void;
  onOpenCert: (id: CertId, targetPage?: NavPage) => void;
}) {
  const dp700 = summaries.dp700;
  const dp800 = summaries.dp800;

  const dp700PlanPct = Math.round((dp700.saved.done.length / Math.max(1, dp700.studyPlan.length)) * 100);
  const dp700SkillPct = Math.round((dp700.understoodCount / Math.max(1, dp700.totalSkills)) * 100);
  const dp700Avg = avgScore(dp700.saved.scores);

  const dp800PlanPct = Math.round((dp800.saved.done.length / Math.max(1, dp800.studyPlan.length)) * 100);
  const dp800SkillPct = Math.round((dp800.understoodCount / Math.max(1, dp800.totalSkills)) * 100);
  const dp800Avg = avgScore(dp800.saved.scores);

  const totalSessionsCompleted = dp700.saved.done.length + dp800.saved.done.length;
  const totalSkillsUnderstood = dp700.understoodCount + dp800.understoodCount;
  const totalSkillsAll = dp700.totalSkills + dp800.totalSkills;
  const totalQuestionsAll = dp700.questionCount + dp800.questionCount;

  return (
    <div className="hub-shell">
      <header className="hub-header">
        <div className="hub-header-inner">
          <div className="hub-brand">
            <div className="hub-mark">
              <img src="/microsoft-certified-associate-badge.svg" alt="Microsoft Certified Associate badge" />
            </div>
            <div>
              <div className="hub-brand-name">Meridian Data Academy</div>
              <div className="hub-brand-sub">Microsoft Data Platform Certification Preparation</div>
            </div>
          </div>
          <div className="topright">
            <span className="tabular">2 Associate Tracks · {totalQuestionsAll} Questions</span>
            <button className="iconbutton" title="Toggle color theme" aria-label="Toggle color theme" onClick={onToggleDark}>
              {dark ? '☼' : '◐'}
            </button>
          </div>
        </div>
      </header>

      <main className="hub-main">
        <section className="hub-intro">
          <div>
            <div className="eyebrow">Certification Selection & Overview</div>
            <h1 className="title">Microsoft Data Platform Academy</h1>
            <p className="subtitle">
              Select a certification workspace to study its official syllabus, technical notes, hands-on labs, question bank, and timed mock examination. Progress, schedules, and analytics remain isolated per certification.
            </p>
          </div>
          <div className="meta-line">
            <span>Passing Standard: 700 / 1000</span>
            <span aria-hidden="true">·</span>
            <span>{totalSkillsUnderstood}/{totalSkillsAll} skills verified</span>
            <span aria-hidden="true">·</span>
            <span>{totalSessionsCompleted}/60 sessions done</span>
          </div>
        </section>

        <div className="hub-grid">
          {([dp700, dp800] as HubCertSummary[]).map((item) => {
            const planPct = Math.round((item.saved.done.length / Math.max(1, item.studyPlan.length)) * 100);
            const skillPct = Math.round((item.understoodCount / Math.max(1, item.totalSkills)) * 100);
            const avg = avgScore(item.saved.scores);
            const hasStarted = item.saved.done.length > 0 || item.understoodCount > 0 || item.saved.scores.length > 0;

            return (
              <article className="cert-card" key={item.id}>
                <div className="cert-card-head">
                  <div>
                    <div className="cert-code-tag">{item.meta.code} · ASSOCIATE</div>
                    <h2 className="cert-card-title">{item.meta.title}</h2>
                    <p className="plan-meta" style={{ margin: 0 }}>
                      {item.meta.examTitle}
                    </p>
                  </div>
                  <span className="time">{item.saved.streak}d streak</span>
                </div>

                <p className="subtitle" style={{ fontSize: 13 }}>
                  {item.meta.subtitle}
                </p>

                <div className="meta-line">
                  <span>{item.totalSkills} measured skills</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.questionCount} questions</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {item.id === 'dp800' && item.labTotalCount
                      ? `${item.labTotalCount} topic labs & 4 capstones`
                      : `${item.studyPlan.length} Fabric labs & 13 modules`}
                  </span>
                </div>

                <div className="cert-metrics-row">
                  <div>
                    <div className="cert-metric-label">Study Plan</div>
                    <div className="cert-metric-val">{planPct}%</div>
                    <div className="stat-note tabular">
                      {item.saved.done.length}/{item.studyPlan.length} sessions
                    </div>
                  </div>
                  <div>
                    <div className="cert-metric-label">Syllabus Confidence</div>
                    <div className="cert-metric-val">{skillPct}%</div>
                    <div className="stat-note tabular">
                      {item.understoodCount}/{item.totalSkills} skills
                    </div>
                  </div>
                  <div>
                    <div className="cert-metric-label">Practice Avg</div>
                    <div className="cert-metric-val">{avg !== null ? `${avg}%` : '—'}</div>
                    <div className="stat-note tabular">
                      {item.saved.scores.length ? `${item.saved.scores.length} attempts` : 'Not tested yet'}
                    </div>
                  </div>
                </div>

                <div className="cert-domains-list">
                  {item.domains.map((d) => {
                    const domDays = item.studyPlan.filter((s) => s.domain === d.id);
                    const domDone = domDays.filter((s) => item.saved.done.includes(String(s.day))).length;
                    const domPct = domDays.length ? Math.round((domDone / domDays.length) * 100) : 0;
                    return (
                      <div key={d.id}>
                        <div className="cert-domain-item">
                          <span>
                            <strong>{d.id}</strong> · {d.title}
                          </span>
                          <span className="tabular">
                            {d.weight} · {domPct}%
                          </span>
                        </div>
                        <div className="progress-track" style={{ marginTop: 4 }}>
                          <div className={`progress-fill ${item.id === 'dp800' ? 'secondary' : ''}`} style={{ width: `${domPct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="meta-line">
                  <span>Exam target: {displayShortDate(item.saved.examDate)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Mock: {item.meta.mockQuestionCount} Qs / {item.meta.mockDurationMinutes} min
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Checked {item.meta.syllabusCheckedDate}</span>
                </div>

                <div className="cert-card-actions">
                  <button className="btn btn-primary" onClick={() => onOpenCert(item.id, 'Overview')}>
                    {hasStarted ? `Resume ${item.meta.code} Workspace →` : `Open ${item.meta.code} Workspace →`}
                  </button>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button className="textlink" onClick={() => onOpenCert(item.id, 'Mock Exam')}>
                      Mock Exam
                    </button>
                    <button className="textlink" onClick={() => onOpenCert(item.id, 'Syllabus')}>
                      Syllabus
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <section className="card">
          <div className="section-head">
            <div>
              <h2 className="section-title">Cross-Certification Readiness Comparison</h2>
              <p className="plan-meta" style={{ margin: '2px 0 0' }}>
                Independent preparation telemetry across both Microsoft Associate exam tracks.
              </p>
            </div>
            <span className="time">Updated from browser storage</span>
          </div>
          <CertComparisonChart
            dp700={{ planPct: dp700PlanPct, skillPct: dp700SkillPct, avgScore: dp700Avg }}
            dp800={{ planPct: dp800PlanPct, skillPct: dp800SkillPct, avgScore: dp800Avg }}
          />
        </section>

        <footer className="footer">
          <strong>Meridian Data Academy</strong> is an independent certification preparation platform and is not affiliated with Microsoft. Confirm official exam skills outlines on Microsoft Learn before sitting an exam.
          <br />
          Color architecture derived from Sanzō Wada’s <em>A Dictionary of Color Combinations, Vol. 2</em>,{' '}
          <a href="https://www.haishokusokan.com/palettes/v2/174" target="_blank" rel="noreferrer">
            Palette II-174 (Dusky Green, Cossack Green, White)
          </a>{' '}
          via Haishoku Sōkan.
        </footer>
      </main>
    </div>
  );
}
