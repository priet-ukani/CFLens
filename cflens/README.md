# CFLens — See Beyond the Code

CFLens is an interactive analytics and visualization suite for Codeforces. It turns contest, submission, rating, and problem-tag data into visual views that help competitive programmers explore performance patterns.

<p align="center">
  <img src="images/Homepage.png" alt="CFLens dashboard preview" width="820"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=111827" alt="React 18"/>
  <img src="https://img.shields.io/badge/Charts-D3%20%2B%20Nivo-7C3AED" alt="D3 and Nivo"/>
  <img src="https://img.shields.io/badge/Data-Codeforces%20API-1F8ACB" alt="Codeforces API"/>
  <img src="https://img.shields.io/badge/Build-Create%20React%20App-09D3AC" alt="Create React App"/>
</p>

## What it explores

- **Rating journeys:** bar-chart race and rating history comparisons.
- **Problem-tag distribution:** donut and tag-level summaries.
- **Country and organization comparisons:** geographic and organization-level statistics.
- **Contest performance:** bump charts, solve funnels, and contest radar views.
- **Submission activity:** calendar heatmaps and submission history.
- **Language/verdict patterns:** radial-bar comparison of accepted, wrong-answer, TLE and compilation-error submissions.

The project combines a static D3/HTML visualization page with React/Nivo chart components. The React insights area has been organized into responsive cards, and the chart containers now use their parent layout rather than reading the physical screen dimensions.

## Screenshots

The screenshots below are committed project captures:

| Dashboard | Submission heatmap | Contest analytics |
|---|---|---|
| ![Dashboard](images/Homepage.png) | ![Heatmap](images/heatmap.png) | ![Funnel](images/funnel_chart.png) |

## Repository structure

~~~text
.
├── cflens/
│   ├── public/
│   │   ├── index.html          # Main static D3/Bootstrap visualization page
│   │   ├── Data/               # Prepared CSV datasets
│   │   ├── js/                 # D3 visualizations and preprocessing artifacts
│   │   └── assets/
│   ├── src/
│   │   ├── App.js              # Responsive React insights dashboard
│   │   ├── App.css
│   │   └── components/         # Nivo bump, calendar, funnel and radial charts
│   ├── images/                 # Project screenshots
│   ├── package.json
│   └── yarn.lock
└── README.md
~~~

## Run locally

Requirements: Node.js 18+ and Yarn classic (v1).

~~~bash
cd cflens
yarn install --frozen-lockfile
yarn start
~~~

Open http://localhost:3000.

Create an optimized production build:

~~~bash
yarn build
~~~

Run the React test suite:

~~~bash
CI=true yarn test --watchAll=false
~~~

## Data and refresh workflow

CFLens uses a mixture of Codeforces API responses and prepared data files. The repository includes CSV/JSON snapshots used by the visualizations so the dashboard can be explored without repeatedly calling the API.

The data-preparation scripts are retained under public/js/Py and related folders as historical project utilities. They should be run in a controlled local environment and their generated artifacts reviewed before replacing committed snapshots.

For a fresh data refresh, document the API query, retrieval date, transformation script, and output schema alongside the generated dataset. Respect Codeforces API rate limits and cache responses rather than issuing large request bursts.

## Project demonstration

[Watch the CFLens walkthrough](https://youtu.be/XUV7kDNnT7Q).

## Engineering roadmap

- [ ] Consolidate duplicated static and React entry points into one application shell.
- [ ] Move data-generation Python scripts out of public/ into a dedicated scripts/ directory.
- [ ] Add typed data schemas and a documented refresh pipeline for each chart.
- [ ] Replace historical hard-coded contest/user snapshots with user-selectable API-backed queries where appropriate.
- [ ] Add loading, empty, stale-data and API-rate-limit states.
- [ ] Add chart-level tests and accessibility checks for tooltips, legends and keyboard navigation.
- [ ] Upgrade the Create React App toolchain or migrate to a maintained build stack after dependency compatibility review.

## Team

CFLens was developed as a data-visualization project. See the project report in cflens/FInal_Report_CFLens.pdf for the original analysis and design context.
