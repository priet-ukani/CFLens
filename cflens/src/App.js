import React from "react";
import "./App.css";
import BumpChart from "./components/bumpchart";
import TimeRangeChart from "./components/TimeRangeChart";
import Funnel from "./components/Funnel";
import MyResponsiveRadialBar from "./components/MyResponsiveRadialBar";

const insights = [
  {
    number: "01",
    title: "Contest rank movement",
    description: "Compare how participants move through the standings during a live contest.",
    component: <BumpChart />,
    wide: true
  },
  {
    number: "02",
    title: "Submission activity",
    description: "Explore daily submission volume and verdict patterns across the year.",
    component: <TimeRangeChart />,
    wide: true
  },
  {
    number: "03",
    title: "Contest solve funnel",
    description: "See how the participant pool narrows as problem difficulty increases.",
    component: <Funnel />
  },
  {
    number: "04",
    title: "Language and verdict mix",
    description: "Compare accepted, wrong-answer, time-limit and compilation outcomes by language.",
    component: <MyResponsiveRadialBar />
  }
];

function App() {
  return (
    <main className="cf-insights">
      <section className="cf-insights-heading">
        <div className="cf-kicker">CFLENS / INSIGHTS</div>
        <div className="cf-heading-row">
          <div>
            <h1>Read the patterns <span>behind the code.</span></h1>
            <p>
              A closer look at contest performance, submission habits and the choices
              competitive programmers make.
            </p>
          </div>
          <a className="cf-video-link" href="https://youtu.be/XUV7kDNnT7Q" target="_blank" rel="noreferrer">
            Watch the walkthrough <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="cf-insights-grid" aria-label="Interactive Codeforces visualizations">
        {insights.map((insight) => (
          <article
            className={insight.wide ? "cf-insight-card cf-insight-card-wide" : "cf-insight-card"}
            key={insight.number}
          >
            <div className="cf-card-heading">
              <span className="cf-card-number">{insight.number}</span>
              <div>
                <h2>{insight.title}</h2>
                <p>{insight.description}</p>
              </div>
            </div>
            <div className="cf-chart-frame">{insight.component}</div>
          </article>
        ))}
      </section>

      <section className="cf-demo-panel">
        <div>
          <span className="cf-kicker">PROJECT WALKTHROUGH</span>
          <h2>See CFLens in action.</h2>
          <p>Explore the complete project demonstration and the ideas behind each visualization.</p>
        </div>
        <div className="cf-video-frame">
          <iframe
            src="https://www.youtube.com/embed/XUV7kDNnT7Q"
            title="CFLens project demonstration"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>
    </main>
  );
}

export default App;
