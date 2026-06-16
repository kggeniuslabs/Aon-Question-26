import React, { useState } from "react";
import "./App.css";

function App() {
  const [active, setActive] = useState("Home");
  const [showSidebar, setShowSidebar] = useState(true);
  const menuItems = ["Home", "Reports", "Settings"];
  const stats = [
    { title: "Revenue", value: "$128.4K", delta: "+14%" },
    { title: "Pipeline", value: "46 Deals", delta: "+7" },
    { title: "Retention", value: "94.2%", delta: "+1.8%" },
  ];
  const progress = [
    { label: "North Region", value: 82 },
    { label: "Central Region", value: 64 },
    { label: "South Region", value: 49 },
  ];
  const activities = [
    "Quarterly forecast submitted",
    "Renewal reminder sent to 8 accounts",
    "New lead imported from campaign",
  ];

  return (
    <div className="dashboard">
      <header className="header">
        <div className="brand-wrap">
          <button
            className="menu-toggle"
            onClick={() => setShowSidebar(!showSidebar)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <div>
            <p className="eyebrow"> INSIGHTS</p>
            <h2>Performance Studio</h2>
          </div>
        </div>
        <button className="ghost-btn">Export Snapshot</button>
      </header>

      {showSidebar && (
        <aside className="sidebar">
          <p className="sidebar-title">Navigation</p>
          {menuItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${active === item ? "active" : ""}`}
              onClick={() => setActive(item)} 
            >
              {item}
            </button>
          ))}

          <div className="support-card">
            <p>Goal Completion</p>
            <strong>76%</strong>
            <span>6 days left in sprint</span>
          </div>
        </aside>
      )}

      <main className="main">
        <section className="hero">
          <div>
            <p className="eyebrow">CURRENT VIEW</p>
            <h1>{active} Command Center</h1>
            <p>
              Track live metrics, monitor regional momentum, and review your
              latest team activity in one place.
            </p>
          </div>
          <div className="hero-pill">Updated 2 min ago</div>
        </section>

        <section className="cards">
          {stats.map((item) => (
            <article className="card" key={item.title}>
              <p>{item.title}</p>
              <h3>{item.value}</h3>
              <span>{item.delta} vs last week</span>
            </article>
          ))}
        </section>

        <section className="panel-grid">
          <article className="panel">
            <h4>Regional Progress</h4>
            {progress.map((item) => (
              <div className="progress-row" key={item.label}>
                <div className="progress-meta">
                  <span>{item.label}</span>
                  <strong>{item.value}%</strong>
                </div>
                <div className="track">
                  <div
                    className="fill"
                    style={{ width: `${item.value}%` }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            ))}
          </article>

          <article className="panel">
            <h4>Recent Activity</h4>
            <ul className="activity-list">
              {activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;