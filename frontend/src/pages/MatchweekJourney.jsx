import React from 'react';
import { useApi } from '../hooks/useApi';
import MatchweekCard from '../components/MatchweekCard';
import './MatchweekJourney.css';

export default function MatchweekJourney() {
  const { data: matchweeks, loading, error } = useApi('/api/matchweeks');

  return (
    <main className="page" aria-labelledby="journey-title">
      <h1 className="page-title" id="journey-title">
        Matchweek <span className="accent">Journey</span>
      </h1>

      {/* Loading state — Requirement 3.10 */}
      {loading && (
        <div className="loading-spinner" role="status" aria-live="polite">
          Loading matchweeks…
        </div>
      )}

      {/* Error state — Requirement 3.7 */}
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {/* Empty state — Requirement 3.9 */}
      {!loading && !error && matchweeks?.length === 0 && (
        <p className="empty-message">No matchweek data is available yet.</p>
      )}

      {/* Cards — Requirement 3.3 / 3.4 / 3.5 */}
      {matchweeks && matchweeks.length > 0 && (
        <div className="matchweek-list" aria-label="Matchweek cards">
          {matchweeks.map((mw) => (
            <MatchweekCard key={mw.matchweek} data={mw} />
          ))}
        </div>
      )}
    </main>
  );
}
