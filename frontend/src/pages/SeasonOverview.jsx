import React from 'react';
import { useApi } from '../hooks/useApi';
import './SeasonOverview.css';

export default function SeasonOverview() {
  const { data, loading, error } = useApi('/api/season');

  return (
    <main className="page" aria-labelledby="season-title">
      <h1 className="page-title" id="season-title">
        Season <span className="accent">Overview</span>
      </h1>

      {loading && (
        <div className="loading-spinner" role="status" aria-live="polite">
          Loading season stats…
        </div>
      )}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {data && (
        <div className="stats-grid">
          {/* Top Scorer — Requirement 2.3 */}
          <article className="stat-card" aria-label="Top scorer">
            <span className="stat-card__label">⚽ Top Scorer</span>
            <span className="stat-card__value">{data.topScorer?.name ?? '—'}</span>
            <span className="stat-card__sub">
              {data.topScorer?.goals ?? 0} goals this season
            </span>
          </article>

          {/* Top Assister — Requirement 2.4 */}
          <article className="stat-card" aria-label="Top assister">
            <span className="stat-card__label">🎯 Top Assister</span>
            <span className="stat-card__value">{data.topAssister?.name ?? '—'}</span>
            <span className="stat-card__sub">
              {data.topAssister?.assists ?? 0} assists this season
            </span>
          </article>

          {/* Biggest Win — Requirement 2.5 */}
          <article className="stat-card" aria-label="Biggest win">
            <span className="stat-card__label">🏆 Biggest Win</span>
            <span className="stat-card__score">
              {data.biggestWin
                ? `${data.biggestWin.homeTeam} ${data.biggestWin.homeScore} – ${data.biggestWin.awayScore} ${data.biggestWin.awayTeam}`
                : '—'}
            </span>
          </article>

          {/* Highest Scoring Match — Requirement 2.6 */}
          <article className="stat-card" aria-label="Highest scoring match">
            <span className="stat-card__label">🔥 Most Goals in a Match</span>
            <span className="stat-card__score">
              {data.highestScoringMatch
                ? `${data.highestScoringMatch.homeTeam} vs ${data.highestScoringMatch.awayTeam}`
                : '—'}
            </span>
            <span className="stat-card__sub">
              {data.highestScoringMatch
                ? `${data.highestScoringMatch.totalGoals} goals total`
                : ''}
            </span>
          </article>
        </div>
      )}
    </main>
  );
}
