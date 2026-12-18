"use client";

import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import SectionHeader from "@/components/SectionHeader";
import {
  statsData,
  YearKey,
  StatsCategory,
  StatsAchievement,
  StatsImpactItem,
} from "../editionData";

export default function Overview() {
  const [selectedYear, setSelectedYear] = useState<YearKey>("2.0");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const currentStats = statsData[selectedYear];

  return (
    <div id="overview">
      <div className="ep-overview">
        <section className="about-section">
          <div className="container">
            <div className="row">
              <div className="col-left">
                <div style={{ position: "relative", zIndex: 10 }}>
                  <h2 className="about-subtitle" data-aos="fade-right">
                    THE PREMIER HACKATHON
                  </h2>
                  <h1
                    className="about-title"
                    data-aos="fade-right"
                    data-aos-delay="200"
                  >
                    WHAT IS <br />
                    <span className="gradient-text big-glitch">HACKOVERFLOW</span>
                  </h1>
                  <div
                    className="decoration-line"
                    data-aos="fade-right"
                    data-aos-delay="400"
                  ></div>
                </div>
              </div>

              <div className="col-right">
                <div
                  className="glass-pane"
                  data-aos="fade-left"
                  data-aos-delay="400"
                >
                  <div className="corner-marker top-left"></div>
                  <div className="corner-marker bottom-right"></div>

                  <p className="about-text">
                    HackOverflow 4.0 is a{" "}
                    <strong>3 days national-level hackathon</strong> that brings
                    together the most creative minds in technology.
                  </p>
                  <p className="about-text">
                    We don&apos;t just write code; we build the future. Whether
                    you are a master of{" "}
                    <span className="highlight-gold">AI/ML</span>, a{" "}
                    <span className="highlight-orange">Blockchain</span> wizard,
                    or a <span className="highlight-pink">Web3</span>{" "}
                    enthusiast, this is your platform to innovate.
                  </p>

                  <div className="stats-row">
                    <div className="stat-item">
                      <span className="stat-number">36h</span>
                      <span className="stat-label">Non-Stop</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">₹2,00,000+</span>
                      <span className="stat-label">Prize Pool</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">250+</span>
                      <span className="stat-label">Hackers</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="orb-3"></div>
        </section>
      </div>

      <section id="stats" className="ep-stats">
        <div className="stats-section">
          <div className="stats-container">
            <SectionHeader
              badge="By The Numbers"
              title="HackOverflow"
              gradientText="Statistics"
              subtitle="Celebrating our milestones and community growth through the years"
            />

            <div className="year-selector">
              {(Object.keys(statsData) as YearKey[]).map((y) => (
                <button
                  key={y}
                  className={`year-btn ${selectedYear === y ? "active" : ""}`}
                  onClick={() => setSelectedYear(y)}
                >
                  {statsData[y].title}
                </button>
              ))}
            </div>

            <div className="grid-12" style={{ marginBottom: "2rem" }}>
              {Object.entries(currentStats.overview).map(([k, v]) => (
                <div key={k} className="card span-3">
                  <div className="overview-number">{v as React.ReactNode}</div>
                  <div className="overview-label">{k.toUpperCase()}</div>
                </div>
              ))}
            </div>

            <div className="grid-12">
              <div className="card span-4">
                <h3 className="card-title">Project Categories</h3>
                {currentStats.categories.map((c: StatsCategory, i: number) => (
                  <div key={i} className="row-item">
                    <span>{c.name}</span>
                    <strong>{c.value}%</strong>
                  </div>
                ))}
              </div>

              <div className="card span-4">
                <h3 className="card-title">Key Achievements</h3>
                {currentStats.achievements.map(
                  (a: StatsAchievement, i: number) => (
                    <div key={i} className="row-item">
                      <span>
                        {a.icon} {a.label}
                      </span>
                      <strong>{a.value}</strong>
                    </div>
                  )
                )}
              </div>

              <div className="card span-4">
                <h3 className="card-title">Impact Highlights</h3>
                <div className="impact-grid">
                  {currentStats.impact.map(
                    (item: StatsImpactItem, idx: number) => (
                      <div key={idx} className="impact-item">
                        <div className="impact-value">{item.value}</div>
                        <div>{item.label}</div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
