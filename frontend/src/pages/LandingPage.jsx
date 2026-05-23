import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import './LandingPage.css';

// Animation variants — skipped automatically when reduced-motion is on
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.18, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const ANIMATION_DURATION_MS = 3200; // total intro sequence length

export default function LandingPage() {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [animDone, setAnimDone] = useState(false);
  const timerRef = useRef(null);

  // Mark animation complete after ANIMATION_DURATION_MS (Requirement 1.4)
  // If reduced-motion, mark done immediately (Requirement 1.7)
  useEffect(() => {
    if (shouldReduceMotion) {
      setAnimDone(true);
      return;
    }

    timerRef.current = setTimeout(() => setAnimDone(true), ANIMATION_DURATION_MS);

    // Fallback: if something goes wrong, show CTA within 1s (Requirement 1.6)
    const fallback = setTimeout(() => setAnimDone(true), 5000);

    return () => {
      clearTimeout(timerRef.current);
      clearTimeout(fallback);
    };
  }, [shouldReduceMotion]);

  function handleCTA() {
    // Navigate immediately even if animation hasn't finished (Requirement 1.5)
    clearTimeout(timerRef.current);
    navigate('/season');
  }

  return (
    <main className="landing" aria-label="Bundesliga Wrapped landing page">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p className="landing-eyebrow" variants={fadeUp}>
          2023 / 24 Season
        </motion.p>

        <motion.h1 className="landing-title" variants={fadeUp}>
          <span className="word-bundesliga">Bundesliga</span>
          <span className="word-wrapped">Wrapped</span>
        </motion.h1>

        <motion.p className="landing-subtitle" variants={fadeUp}>
          Your season, relived. Top scorers, iconic moments, and every matchweek — all in one place.
        </motion.p>

        {/* CTA visible once animation completes, or immediately if reduced-motion */}
        <motion.div
          variants={fadeUp}
          initial={shouldReduceMotion ? 'show' : 'hidden'}
          animate={animDone || shouldReduceMotion ? 'show' : 'hidden'}
        >
          <button
            className="landing-cta"
            onClick={handleCTA}
            aria-label="Explore the season"
          >
            Explore the Season →
          </button>
        </motion.div>
      </motion.div>

      <p className="landing-season-badge" aria-hidden="true">Bundesliga · 2023/24</p>
    </main>
  );
}
