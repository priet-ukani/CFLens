import React from "react";
import "./App.css";
import BumpChart from "./components/bumpchart";
import TimeRangeChart from "./components/TimeRangeChart";
import Funnel from "./components/Funnel";
import MyResponsiveRadialBar from "./components/MyResponsiveRadialBar";

const visualizations = [
  {
    number: "01",
    title: "Contest rank journey",
    description: "Compare how participant rankings move throughout a two-hour contest.",
    component: <BumpChart />,
    className: "chart-wide"
  },
  {
    number: "02",
    title: "Submission activity",
    description: "Explore a year of practice activity. Hover over a day to inspect submission counts and verdicts.",
    component: <TimeRangeChart />,
    className: "chart-wide"
  },
  {
    number: "03",
    title: "Contest solve funnel",
    description: "See how the number of participants narrows as problem difficulty increases.",
    component: <Funnel />,
    className: ""
  },
  {
    number: "04",
    title: "Language and verdict mix",
    description: "Compare accepted, wrong-answer, TLE and compilation-error submissions across languages.",
    component: <MyResponsiveRadialBar />,
    className: ""
  }
];

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="CFLens home">
          <span className="brand-mark">CF</span>
          <span>CFLens<span className="brand-dot">.</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#visualizations">Visualizations</a>
          <a href="#about">About</a>
          <a href="https://codeforces.com/" target="_blank" rel="noreferrer">Codeforces ↗</a>
        </nav>
        <a className="header-link" href="https://github.com/priet-ukani/CFLens" target="_blank" rel="noreferrer">View source <span>↗</span></a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot"></span> COMPETITIVE PROGRAMMING ANALYTICS</div>
            <h1>See the patterns<br />behind <em>every solve.</em></h1>
            <p className="hero-description">A visual exploration of Codeforces performance — from contest momentum and submission habits to problem difficulty and language trends.</p>
            <div className="hero-actions">
              <a className="button-primary" href="#visualizations">Explore visualizations <span>↓</span></a>
              <a className="button-quiet" href="https://youtu.be/XUV7kDNnT7Q" target="_blank" rel="noreferrer">Watch project demo ↗</a>
            </div>
            <div className="hero-footnote"><span>BUILT WITH D3 · REACT · NIVO</span><span>DATA STORYTELLING FOR PROBLEM SOLVERS</span></div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid"></div>
            <div className="art-ring ring-one"></div>
            <div className="art-ring ring-two"></div>
            <div className="art-core">CF<span>⌁</span></div>
            <div className="art-label label-top">RATING / TREND</div>
            <div className="art-label label-bottom">SOLVE · LEARN · REPEAT</div>
            <div className="art-line line-one"></div>
            <div className="art-line line-two"></div>
          </div>
        </section>

        <section className="insight-strip" aria-label="What CFLens explores">
          <div><strong>09</strong><span>Visualization concepts</span></div>
          <div><strong>01</strong><span>Competitive programming platform</span></div>
          <div><strong>∞</strong><span>Ways to inspect performance</span></div>
        </section>

        <section className="visualization-section" id="visualizations">
          <div className="section-heading">
            <div><div className="eyebrow">THE ANALYTICS WORKSPACE / 01—04</div><h2>Explore the <em>data.</em></h2></div>
            <p>Each view highlights a different signal in the competitive programming journey. Interact with the charts to reveal the details behind the trends.</p>
          </div>
          <div className="visualization-grid">
            {visualizations.map((item) => (
              <article className={`visual-card ${item.className}`} key={item.number}>
                <div className="visual-card-head">
                  <span className="visual-number">{item.number}</span>
                  <span className="visual-kicker">INTERACTIVE VIEW</span>
                </div>
                <h3>{item.title}</h3>
                <p className="visual-description">{item.description}</p>
                <div className="chart-area">{item.component}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-mark">CF<span>⌁</span></div>
          <div><div className="eyebrow">ABOUT THE PROJECT</div><h2>More than a rating.<br /><em>A way to understand progress.</em></h2><p>CFLens brings together visualizations for contest performance, practice consistency, problem-solving distributions and submission behavior. It was created as a data visualization project using Codeforces data, React and D3/Nivo.</p></div>
          <a className="button-primary" href="https://github.com/priet-ukani/CFLens" target="_blank" rel="noreferrer">Explore the code <span>↗</span></a>
        </section>
      </main>

      <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">CF</span><span>CFLens<span className="brand-dot">.</span></span></a><span>SEE BEYOND THE CODE · BUILT FOR THE CURIOUS</span><a href="https://github.com/priet-ukani/CFLens" target="_blank" rel="noreferrer">GitHub ↗</a></footer>
    </div>
  );
}

export default App;
