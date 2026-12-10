# CFLens — See Beyond the Code

CFLens is an interactive analytics and data-visualization project for exploring competitive programming performance on Codeforces. It combines React, D3 and Nivo to turn contest, submission and problem-set data into visual stories.

## What it explores

- **Contest rank journey:** compare participant rankings across a two-hour contest.
- **Submission activity:** inspect a year of daily submissions and verdict breakdowns.
- **Contest solve funnel:** visualize how participant counts change as problem difficulty increases.
- **Language and verdict mix:** compare accepted, wrong-answer, time-limit and compilation-error submissions across languages.
- **Problem tags and distributions:** explore tag-level statistics and contest/problem-set patterns through the included static visualizations and data assets.
- **Geographic and organization views:** inspect rating statistics by country and organization.

The project includes historical snapshots and precomputed data. Not every visualization is connected to a live Codeforces API request, so displayed results should be read as the dataset snapshot described by each chart rather than as a live account dashboard.

## Preview

The React application presents the main interactive charts in a responsive analytics workspace. A project walkthrough is available in the [demo video](https://youtu.be/XUV7kDNnT7Q).

## Technology

- React 18 and Create React App
- D3.js
- Nivo charts: bump, calendar/time-range, funnel and radial bar
- JavaScript, HTML and CSS
- Python data-preparation scripts

## Repository structure

~~~text
.
├── cflens/
│   ├── public/
│   │   ├── Data/             # Precomputed country, organization and rating data
│   │   ├── css/              # Legacy static visualization assets
│   │   ├── js/               # Static chart scripts and prepared JSON/CSV data
│   │   └── index.html        # Static-site entry point
│   ├── src/
│   │   ├── components/       # Reusable Nivo chart components
│   │   ├── App.js            # React analytics dashboard
│   │   ├── App.css           # Dashboard visual system
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
├── README.md
└── images/                   # Project screenshots
~~~

## Run locally

Requires Node.js 18 or later.

~~~bash
cd cflens
npm ci
npm start
~~~

Open [http://localhost:3000](http://localhost:3000).

Create a production build:

~~~bash
npm run build
~~~

## Data and provenance

The repository retains precomputed contest, rating, tag and submission datasets used by the original visualizations. Some data files are large because they preserve the original project snapshots. Do not interpret these snapshots as real-time values; refresh them through the corresponding data-preparation workflow when updating the project.

The React chart components use static sample datasets in several places. A future data refresh should record the Codeforces API endpoint, retrieval date, user/contest scope, and transformation script alongside each generated file.

## Quality checks

GitHub Actions installs the locked npm dependencies and builds the React app on every push and pull request.

~~~bash
npm ci
npm run build
~~~

## Roadmap

- [ ] Replace remaining hard-coded chart data with typed data adapters and documented snapshots.
- [ ] Add an optional Codeforces handle input and a server-side API proxy with rate limiting.
- [ ] Add loading, empty and API-error states to user-driven visualizations.
- [ ] Add date-range and contest filters shared across charts.
- [ ] Consolidate legacy static D3 pages into the React app or archive them clearly.
- [ ] Migrate from Create React App to Vite after verifying the chart dependencies and deployment workflow.
- [ ] Add unit tests for data transforms and chart input validation.

## Demo

[Watch the CFLens walkthrough](https://youtu.be/XUV7kDNnT7Q).
