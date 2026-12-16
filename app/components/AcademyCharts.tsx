'use client';

import type { ScoreEntry } from '../types';

export function CertComparisonChart({
  dp700,
  dp800,
}: {
  dp700: { planPct: number; skillPct: number; avgScore: number | null };
  dp800: { planPct: number; skillPct: number; avgScore: number | null };
}) {
  const rows = [
    { label: 'Study plan completion', a: dp700.planPct, b: dp800.planPct },
    { label: 'Syllabus confidence', a: dp700.skillPct, b: dp800.skillPct },
    { label: 'Practice score average', a: dp700.avgScore ?? 0, b: dp800.avgScore ?? 0, aNull: dp700.avgScore === null, bNull: dp800.avgScore === null },
  ];

  const width = 620;
  const height = 196;
  const labelW = 165;
  const barMaxW = 385;

  return (
    <div className="chart-wrap">
      <div className="chart-legend">
        <span className="chart-legend-item">
          <i className="chart-swatch" style={{ background: 'var(--dusky-green-ui)' }} />
          DP-700 (Fabric Data Engineer)
        </span>
        <span className="chart-legend-item">
          <i className="chart-swatch" style={{ background: 'var(--cossack-green-ui)' }} />
          DP-800 (SQL AI Developer)
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label="DP-700 versus DP-800 readiness comparison chart"
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      >
        {[0, 25, 50, 75, 100].map((tick) => {
          const x = labelW + (tick / 100) * barMaxW;
          return (
            <g key={tick}>
              <line x1={x} y1={8} x2={x} y2={height - 26} stroke="var(--border)" strokeWidth="1" />
              <text x={x} y={height - 8} textAnchor="middle" fontSize="10" fill="var(--text-muted)" className="tabular">
                {tick}%
              </text>
            </g>
          );
        })}

        {rows.map((row, idx) => {
          const yBase = 20 + idx * 52;
          const wA = Math.max(0, Math.min(100, row.a)) * (barMaxW / 100);
          const wB = Math.max(0, Math.min(100, row.b)) * (barMaxW / 100);
          return (
            <g key={row.label}>
              <text x={0} y={yBase + 16} fontSize="12" fontWeight="600" fill="var(--text)">
                {row.label}
              </text>
              <rect x={labelW} y={yBase} width={barMaxW} height={11} rx={2} fill="var(--background)" stroke="var(--border)" strokeWidth="1" />
              {wA > 0 && <rect x={labelW} y={yBase} width={wA} height={11} rx={2} fill="var(--dusky-green-ui)" />}
              <text x={labelW + barMaxW + 10} y={yBase + 9} fontSize="10" fill="var(--text-muted)" className="tabular">
                {row.aNull ? '—' : `${row.a}%`}
              </text>

              <rect x={labelW} y={yBase + 16} width={barMaxW} height={11} rx={2} fill="var(--background)" stroke="var(--border)" strokeWidth="1" />
              {wB > 0 && <rect x={labelW} y={yBase + 16} width={wB} height={11} rx={2} fill="var(--cossack-green-ui)" />}
              <text x={labelW + barMaxW + 10} y={yBase + 25} fontSize="10" fill="var(--text-muted)" className="tabular">
                {row.bNull ? '—' : `${row.b}%`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function DomainReadinessChart({
  items,
}: {
  items: { id: string; title: string; planPct: number; skillPct: number; accuracyPct: number | null }[];
}) {
  const width = 560;
  const height = 196;
  const labelW = 140;
  const barMaxW = 350;

  return (
    <div className="chart-wrap">
      <div className="chart-legend">
        <span className="chart-legend-item">
          <i className="chart-swatch" style={{ background: 'var(--dusky-green-ui)' }} />
          Study plan %
        </span>
        <span className="chart-legend-item">
          <i className="chart-swatch" style={{ background: 'var(--cossack-green-ui)' }} />
          Syllabus confidence %
        </span>
        <span className="chart-legend-item">
          <i className="chart-swatch" style={{ background: 'var(--border-strong)' }} />
          Quiz / mock accuracy %
        </span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label="Domain readiness across plan, syllabus, and quiz accuracy"
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      >
        {[0, 25, 50, 75, 100].map((tick) => {
          const x = labelW + (tick / 100) * barMaxW;
          return (
            <g key={tick}>
              <line x1={x} y1={6} x2={x} y2={height - 24} stroke="var(--border)" strokeWidth="1" />
              <text x={x} y={height - 6} textAnchor="middle" fontSize="10" fill="var(--text-muted)" className="tabular">
                {tick}%
              </text>
            </g>
          );
        })}

        {items.map((item, idx) => {
          const yBase = 14 + idx * 54;
          const wPlan = Math.max(0, Math.min(100, item.planPct)) * (barMaxW / 100);
          const wSkill = Math.max(0, Math.min(100, item.skillPct)) * (barMaxW / 100);
          const wAcc = item.accuracyPct !== null ? Math.max(0, Math.min(100, item.accuracyPct)) * (barMaxW / 100) : 0;
          return (
            <g key={item.id}>
              <text x={0} y={yBase + 13} fontSize="12" fontWeight="700" fill="var(--text)">
                {item.id}
              </text>
              <text x={0} y={yBase + 27} fontSize="10" fill="var(--text-muted)">
                {item.title.length > 20 ? `${item.title.slice(0, 20)}…` : item.title}
              </text>

              <rect x={labelW} y={yBase} width={barMaxW} height={9} rx={2} fill="var(--background)" stroke="var(--border)" strokeWidth="1" />
              {wPlan > 0 && <rect x={labelW} y={yBase} width={wPlan} height={9} rx={2} fill="var(--dusky-green-ui)" />}
              <text x={labelW + barMaxW + 8} y={yBase + 8} fontSize="10" fill="var(--text-muted)" className="tabular">
                {item.planPct}%
              </text>

              <rect x={labelW} y={yBase + 13} width={barMaxW} height={9} rx={2} fill="var(--background)" stroke="var(--border)" strokeWidth="1" />
              {wSkill > 0 && <rect x={labelW} y={yBase + 13} width={wSkill} height={9} rx={2} fill="var(--cossack-green-ui)" />}
              <text x={labelW + barMaxW + 8} y={yBase + 21} fontSize="10" fill="var(--text-muted)" className="tabular">
                {item.skillPct}%
              </text>

              <rect x={labelW} y={yBase + 26} width={barMaxW} height={9} rx={2} fill="var(--background)" stroke="var(--border)" strokeWidth="1" />
              {wAcc > 0 && <rect x={labelW} y={yBase + 26} width={wAcc} height={9} rx={2} fill="var(--border-strong)" />}
              <text x={labelW + barMaxW + 8} y={yBase + 34} fontSize="10" fill="var(--text-muted)" className="tabular">
                {item.accuracyPct === null ? '—' : `${item.accuracyPct}%`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ScoreTrajectoryChart({ history, scores }: { history: ScoreEntry[]; scores: number[] }) {
  const points = history.length
    ? history.slice(-12).map((entry, idx) => ({
        label: entry.mode === 'mock' ? 'Mock' : 'Quiz',
        sub: entry.date.slice(5),
        value: entry.percent,
        idx,
      }))
    : scores.slice(-12).map((value, idx) => ({
        label: 'Session',
        sub: `#${idx + 1}`,
        value,
        idx,
      }));

  if (!points.length) {
    return (
      <div className="callout-surface" style={{ margin: '12px 0 0' }}>
        <div className="empty-title">No assessment trajectory yet</div>
        <p className="plan-meta" style={{ margin: 0 }}>
          Complete a 5-question Daily Quiz or a full Mock Exam to plot your score trend against the 70% readiness benchmark.
        </p>
      </div>
    );
  }

  const width = 520;
  const height = 180;
  const padL = 36;
  const padR = 16;
  const padT = 16;
  const padB = 30;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const coords = points.map((p, i) => {
    const x = points.length === 1 ? padL + plotW / 2 : padL + (i / (points.length - 1)) * plotW;
    const y = padT + ((100 - Math.max(0, Math.min(100, p.value))) / 100) * plotH;
    return { ...p, x, y };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');
  const passY = padT + (30 / 100) * plotH;

  return (
    <div className="chart-wrap">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label="Recent quiz and mock exam score trajectory"
        style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
      >
        {[0, 50, 70, 100].map((tick) => {
          const y = padT + ((100 - tick) / 100) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke={tick === 70 ? 'var(--cossack-green-ui)' : 'var(--border)'}
                strokeWidth="1"
                strokeDasharray={tick === 70 ? '4 4' : undefined}
              />
              <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="10" fill={tick === 70 ? 'var(--cossack-green-text)' : 'var(--text-muted)'} className="tabular">
                {tick}%
              </text>
            </g>
          );
        })}

        {coords.length > 1 && <polyline fill="none" stroke="var(--dusky-green-ui)" strokeWidth="2" points={polyline} />}

        {coords.map((c) => (
          <g key={`${c.idx}-${c.sub}`}>
            <circle cx={c.x} cy={c.y} r="4" fill={c.value >= 70 ? 'var(--cossack-green-ui)' : 'var(--dusky-green-ui)'} stroke="var(--surface)" strokeWidth="1.5" />
            <text x={c.x} y={c.y - 8} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text)" className="tabular">
              {c.value}%
            </text>
            <text x={c.x} y={height - 8} textAnchor="middle" fontSize="10" fill="var(--text-muted)" className="tabular">
              {c.sub}
            </text>
          </g>
        ))}
        <text x={width - padR} y={passY - 5} textAnchor="end" fontSize="9" fill="var(--cossack-green-text)">
          70% target
        </text>
      </svg>
    </div>
  );
}
