import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavBar.css';

const LINKS = [
  { to: '/season',     label: 'Season Overview' },
  { to: '/matchweeks', label: 'Matchweek Journey' },
  { to: '/moments',    label: 'Favourite Moments' },
];

export default function NavBar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <span className="navbar-brand">
        <span className="accent">BL</span> Wrapped
      </span>
      <ul className="navbar-links" role="list">
        {LINKS.map(({ to, label }) => (
          <li key={to}>
            {/* NavLink applies .active class automatically — Requirement 6.5 */}
            <NavLink
              to={to}
              className={({ isActive }) =>
                isActive ? 'navbar-link navbar-link--active' : 'navbar-link'
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
