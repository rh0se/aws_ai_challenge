# Requirements Document

## Introduction

Bundesliga Wrapped is a full-stack web application that presents a visually engaging, Spotify Wrapped-style summary of a Bundesliga season. The app reads match and player data from an AWS S3 bucket and presents it across four pages: an animated landing page, a season overview with top stats, a scrollable matchweek journey, and a favourite moments highlight reel. The frontend is built with React and hosted on AWS S3 static hosting; the backend is built with Node.js and Express and hosted on AWS EC2.

## Glossary

- **App**: The Bundesliga Wrapped full-stack web application.
- **Frontend**: The React single-page application served via AWS S3 static hosting.
- **Backend**: The Node.js + Express API server hosted on AWS EC2.
- **Data_Store**: The AWS S3 bucket containing Bundesliga season data (match results, player stats, matchweek records).
- **Landing_Page**: The animated introductory page displayed when a user first opens the App.
- **Season_Overview**: The page displaying aggregated top statistics for the entire season.
- **Matchweek_Journey**: The scrollable page displaying one card per matchweek with results and standout moments.
- **Favourite_Moments**: The page highlighting the single best moment from each matchweek.
- **Top_Scorer**: The player with the highest total goals in the season.
- **Top_Assister**: The player with the highest total assists in the season.
- **Biggest_Win**: The match with the largest goal difference in the season.
- **Highest_Scoring_Match**: The match with the most total goals in the season.
- **Standout_Moment**: The most notable event or performance in a given matchweek, derived from match data.
- **Top_Performer**: The player with the best statistical performance in a given matchweek.
- **Matchweek_Card**: A UI card component representing a single matchweek in the Matchweek_Journey.

---

## Requirements

### Requirement 1: Animated Landing Page

**User Story:** As a visitor, I want to see an animated intro when I open the app, so that I feel the excitement of a Bundesliga Wrapped reveal before exploring the season data.

#### Acceptance Criteria

1. WHEN a user navigates to the root URL, THE Frontend SHALL display the Landing_Page with an animated "Bundesliga Wrapped" intro sequence.
2. THE Landing_Page SHALL use a dark background with Bundesliga red as the primary accent color throughout all animations and text highlights.
3. WHEN the intro animation completes, THE Frontend SHALL display a call-to-action element that is both visible and interactive, allowing the user to proceed to the Season_Overview.
4. THE Landing_Page animation SHALL complete within 5 seconds without requiring user interaction.
5. IF the user activates the call-to-action before the animation completes, THEN THE Frontend SHALL immediately navigate to the Season_Overview without waiting for the animation to finish.
6. IF the animation fails to render, THEN THE Frontend SHALL skip the animation and display the call-to-action within 1 second of the failure.
7. WHERE the user has enabled a reduced-motion preference in their operating system or browser, THE Frontend SHALL skip all animations on the Landing_Page and display the call-to-action immediately on page load.

---

### Requirement 2: Season Overview — Top Stats

**User Story:** As a fan, I want to see the top statistics for the entire season on one page, so that I can quickly understand the season's highlights at a glance.

#### Acceptance Criteria

1. WHEN a user navigates to the Season_Overview, THE Frontend SHALL request aggregated season statistics from the Backend.
2. WHEN the Backend receives a request for season statistics, THE Backend SHALL read the relevant data from the Data_Store and return the Top_Scorer, Top_Assister, Biggest_Win, and Highest_Scoring_Match.
3. WHEN the Frontend receives a successful response, THE Season_Overview SHALL display the Top_Scorer's name and total goal count.
4. WHEN the Frontend receives a successful response, THE Season_Overview SHALL display the Top_Assister's name and total assist count.
5. WHEN the Frontend receives a successful response, THE Season_Overview SHALL display the Biggest_Win's home team, away team, and final score.
6. WHEN the Frontend receives a successful response, THE Season_Overview SHALL display the Highest_Scoring_Match's home team, away team, and total goals scored.
7. IF the Backend cannot retrieve data from the Data_Store, THEN THE Backend SHALL return an error response with an HTTP 503 status code and a message identifying the failure.
8. IF the Backend returns an error response, THEN THE Frontend SHALL display a user-readable error message on the Season_Overview in place of the statistics, and the message SHALL not expose internal system details.
9. THE Season_Overview SHALL use a dark background with Bundesliga red (`#E32221`) as the accent color for headings and highlighted values.

---

### Requirement 3: Matchweek Journey — Scrollable Cards

**User Story:** As a fan, I want to scroll through a card for each matchweek, so that I can relive the season week by week and see results and standout performances.

#### Acceptance Criteria

1. WHEN a user navigates to the Matchweek_Journey, THE Frontend SHALL request matchweek data for all matchweeks from the Backend.
2. WHEN the Backend receives a request for matchweek data, THE Backend SHALL read the relevant data from the Data_Store and return, for each matchweek: the matchweek number, all match results (home team, away team, home score, away score), the Standout_Moment description, and the Top_Performer's name and one associated numeric statistic.
3. WHEN the Frontend receives a successful response containing one or more matchweeks, THE Matchweek_Journey SHALL render one Matchweek_Card per matchweek in ascending matchweek order.
4. THE Matchweek_Journey SHALL be vertically scrollable, allowing the user to navigate through all Matchweek_Cards without pagination.
5. WHEN a Matchweek_Card is rendered, THE card SHALL display the matchweek number, all match results for that matchweek, the Standout_Moment description, and the Top_Performer's name and numeric statistic.
6. IF the Backend cannot retrieve matchweek data from the Data_Store, THEN THE Backend SHALL return an error response with an HTTP 503 status code and a descriptive error message.
7. IF the Backend returns an error response, THEN THE Frontend SHALL display a user-readable error message on the Matchweek_Journey in place of the cards.
8. THE Matchweek_Journey SHALL use a dark background with light-colored text and Bundesliga red (`#E32221`) as the accent color for card headers and highlights.
9. IF the Backend returns a successful response containing zero matchweeks, THEN THE Frontend SHALL display a message indicating that no matchweek data is available.
10. WHILE the Frontend is waiting for the Backend response, THE Matchweek_Journey SHALL display a loading indicator in place of the cards.

---

### Requirement 4: Favourite Moments Page

**User Story:** As a fan, I want to see the best moment from each matchweek collected in one place, so that I can enjoy a curated highlight reel of the entire season.

#### Acceptance Criteria

1. WHEN a user navigates to the Favourite_Moments page, THE Frontend SHALL request the best moment for each matchweek from the Backend.
2. WHEN the Backend receives a request for favourite moments, THE Backend SHALL read the relevant data from the Data_Store and return one Standout_Moment per matchweek, including the matchweek number and a description of the moment.
3. IF the Backend returns a successful response, THEN THE Favourite_Moments page SHALL display one highlight entry per matchweek in ascending matchweek order.
4. WHEN a highlight entry is rendered, THE entry SHALL display the matchweek number and the Standout_Moment description.
5. IF the Backend cannot retrieve favourite moments data from the Data_Store, THEN THE Backend SHALL return an HTTP 503 response with a message identifying the failure.
6. IF the Backend returns an error response, THEN THE Frontend SHALL display a user-readable error message on the Favourite_Moments page in place of the highlights, and the message SHALL not expose internal system details.
7. THE Favourite_Moments page SHALL use a dark background with Bundesliga red (`#E32221`) as the accent color for matchweek labels and highlighted text.
8. IF the Backend returns a successful response containing zero moments, THEN THE Frontend SHALL display a message indicating that no favourite moments are available.

---

### Requirement 5: Backend Data Access from AWS S3

**User Story:** As a developer, I want the backend to reliably read Bundesliga season data from the S3 bucket, so that all pages receive accurate and consistent data.

#### Acceptance Criteria

1. THE Backend SHALL read all Bundesliga season data exclusively from the Data_Store (AWS S3 bucket).
2. WHEN the Backend starts, THE Backend SHALL attempt to verify connectivity to the Data_Store within 10 seconds and log a message that explicitly states whether the check succeeded or failed.
3. IF the Data_Store connectivity check fails at startup, THEN THE Backend SHALL log the error and continue the startup process without serving data requests until connectivity is confirmed.
4. IF the Data_Store is unreachable at request time — defined as a connection failure or no response within 10 seconds — THEN THE Backend SHALL return an HTTP 503 response to the caller within 10 seconds of the original request.
5. WHEN the Backend receives a request to the `/health` endpoint and the Backend can reach the Data_Store within 10 seconds, THE Backend SHALL return an HTTP 200 response.
6. IF the `/health` endpoint cannot reach the Data_Store within 10 seconds, THEN THE Backend SHALL return an HTTP 503 response with a message indicating that the Data_Store is unreachable.

---

### Requirement 6: Frontend Navigation

**User Story:** As a user, I want to navigate between the four pages of the app, so that I can explore each section at will after the initial intro.

#### Acceptance Criteria

1. THE Frontend SHALL provide navigation controls that allow the user to move between the Season_Overview, Matchweek_Journey, and Favourite_Moments pages from any of those three pages.
2. THE Frontend SHALL NOT display the navigation controls on the Landing_Page.
3. THE Frontend SHALL preserve the dark theme with Bundesliga red (`#E32221`) accent color in all navigation controls.
4. WHEN a user selects a navigation target, THE Frontend SHALL render the selected page within 300ms of the interaction, assuming the page data is already loaded.
5. WHILE a page is the active route, THE Frontend SHALL apply the `#E32221` accent color to the label or indicator element of the corresponding navigation control to distinguish it from inactive controls.

---

### Requirement 7: Responsive Layout

**User Story:** As a user, I want the app to be usable on both desktop and mobile browsers, so that I can enjoy Bundesliga Wrapped on any device.

#### Acceptance Criteria

1. THE Frontend SHALL render all four pages in a single-column layout on viewports narrower than 768px.
2. THE Frontend SHALL render all four pages in a multi-column layout on viewports 768px wide or wider, where the layout benefits from additional horizontal space.
3. THE Frontend SHALL scale all text, images, and interactive elements so that no horizontal scrollbar appears on viewports 320px wide or wider.
4. THE Frontend SHALL ensure all interactive elements have a minimum touch target size of 44×44 CSS pixels on viewports narrower than 768px.
5. THE Frontend SHALL use relative units (such as percentages, em, or rem) for font sizes so that text scales correctly when the user changes their browser's default font size.
