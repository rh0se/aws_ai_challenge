import React from 'react';
import { useApi } from '../hooks/useApi';
import './FavouriteMoments.css';

export default function FavouriteMoments() {
  const { data: moments, loading, error } = useApi('/api/moments');

  return (
    <main className="page" aria-labelledby="moments-title">
      <h1 className="page-title" id="moments-title">
        Favourite <span className="accent">Moments</span>
      </h1>

      {loading && (
        <div className="loading-spinner" role="status" aria-live="polite">
          Loading favourite moments…
        </div>
      )}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {/* Empty state — Requirement 4.8 */}
      {!loading && !error && moments?.length === 0 && (
        <p className="empty-message">No favourite moments are available yet.</p>
      )}

      {/* Moments list — Requirement 4.3 / 4.4 */}
      {moments && moments.length > 0 && (
        <ol className="moments-list" aria-label="Favourite moments by matchweek">
          {moments.map((item) => (
            <li key={item.matchweek} className="moment-entry">
              <span className="moment-entry__week">
                Matchweek <span className="accent">{item.matchweek}</span>
              </span>
              <p className="moment-entry__text">{item.moment}</p>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
