import React, { useState } from 'react';
import './MatchweekCard.css';

export default function MatchweekCard({ data }) {
  const { matchweek, matches = [], standoutMoment, topPerformer } = data;
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="mw-card" aria-label={`Matchweek ${matchweek}`}>
      {/* Header */}
      <header className="mw-card__header">
        <h2 className="mw-card__week">
          <span className="accent">Matchweek</span> {matchweek}
        </h2>
        <button
          className="mw-card__toggle"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={`mw-matches-${matchweek}`}
        >
          {expanded ? 'Hide results ▲' : 'Show results ▼'}
        </button>
      </header>

      {/* Match results — collapsible */}
      {expanded && (
        <ul
          id={`mw-matches-${matchweek}`}
          className="mw-card__matches"
          aria-label={`Match results for matchweek ${matchweek}`}
        >
          {matches.map((m, i) => (
            <li key={i} className="mw-card__match">
              <span className="mw-card__team mw-card__team--home">{m.homeTeam}</span>
              <span className="mw-card__score">
                {m.homeScore} – {m.awayScore}
              </span>
              <span className="mw-card__team mw-card__team--away">{m.awayTeam}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Standout moment */}
      {standoutMoment && (
        <div className="mw-card__moment">
          <span className="mw-card__moment-label">✨ Standout Moment</span>
          <p className="mw-card__moment-text">{standoutMoment}</p>
        </div>
      )}

      {/* Top performer */}
      {topPerformer && (
        <div className="mw-card__performer">
          <span className="mw-card__performer-label">🌟 Top Performer</span>
          <span className="mw-card__performer-name">{topPerformer.name}</span>
          <span className="mw-card__performer-stat">
            {topPerformer.value} {topPerformer.stat}
          </span>
        </div>
      )}
    </article>
  );
}
