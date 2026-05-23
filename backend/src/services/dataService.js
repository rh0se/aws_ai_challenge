const { fetchJSON } = require('./s3Service');

// S3 key constants — adjust to match your actual bucket layout
const KEYS = {
  matches: 'data/matches.json',
  players: 'data/players.json',
  matchweeks: 'data/matchweeks.json',
};

/**
 * Compute season-level top stats from raw S3 data.
 * Expected matches.json shape:
 *   [ { matchweek, homeTeam, awayTeam, homeScore, awayScore }, ... ]
 * Expected players.json shape:
 *   [ { name, goals, assists }, ... ]
 */
async function getSeasonStats() {
  const [matches, players] = await Promise.all([
    fetchJSON(KEYS.matches),
    fetchJSON(KEYS.players),
  ]);

  // Top scorer
  const topScorer = players.reduce((best, p) =>
    p.goals > (best?.goals ?? -1) ? p : best, null);

  // Top assister
  const topAssister = players.reduce((best, p) =>
    p.assists > (best?.assists ?? -1) ? p : best, null);

  // Biggest win (largest goal difference)
  const biggestWin = matches.reduce((best, m) => {
    const diff = Math.abs(m.homeScore - m.awayScore);
    return diff > (best ? Math.abs(best.homeScore - best.awayScore) : -1) ? m : best;
  }, null);

  // Highest scoring match
  const highestScoringMatch = matches.reduce((best, m) => {
    const total = m.homeScore + m.awayScore;
    return total > (best ? best.homeScore + best.awayScore : -1) ? m : best;
  }, null);

  return {
    topScorer: topScorer
      ? { name: topScorer.name, goals: topScorer.goals }
      : null,
    topAssister: topAssister
      ? { name: topAssister.name, assists: topAssister.assists }
      : null,
    biggestWin: biggestWin
      ? {
          homeTeam: biggestWin.homeTeam,
          awayTeam: biggestWin.awayTeam,
          homeScore: biggestWin.homeScore,
          awayScore: biggestWin.awayScore,
        }
      : null,
    highestScoringMatch: highestScoringMatch
      ? {
          homeTeam: highestScoringMatch.homeTeam,
          awayTeam: highestScoringMatch.awayTeam,
          totalGoals: highestScoringMatch.homeScore + highestScoringMatch.awayScore,
        }
      : null,
  };
}

/**
 * Return per-matchweek data.
 * Expected matchweeks.json shape:
 *   [
 *     {
 *       matchweek: number,
 *       matches: [ { homeTeam, awayTeam, homeScore, awayScore }, ... ],
 *       standoutMoment: string,
 *       topPerformer: { name: string, stat: string, value: number }
 *     },
 *     ...
 *   ]
 */
async function getMatchweeks() {
  const matchweeks = await fetchJSON(KEYS.matchweeks);
  return matchweeks.sort((a, b) => a.matchweek - b.matchweek);
}

/**
 * Return one favourite moment per matchweek.
 */
async function getFavouriteMoments() {
  const matchweeks = await getMatchweeks();
  return matchweeks.map((mw) => ({
    matchweek: mw.matchweek,
    moment: mw.standoutMoment,
  }));
}

module.exports = { getSeasonStats, getMatchweeks, getFavouriteMoments };
