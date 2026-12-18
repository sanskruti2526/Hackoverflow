"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import SectionHeader from "@/components/SectionHeader";
import {
  ourSponsorsData,
  pastSponsorsData,
  sponsorStatsData,
  sponsorBenefitsData,
  galleryData,
  GalleryYearKey,
  GalleryDay,
} from "../editionData";

export default function SponsorsGallery() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<GalleryYearKey>("4.0");
  const [showAll40, setShowAll40] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 900 });
    const move = (e: MouseEvent) =>
      setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const currentGallery = galleryData[selectedYear];
  const days: GalleryDay[] = [1, 2, 3];
  const memories =
    selectedYear === "4.0" && !showAll40
      ? currentGallery.memories.filter((m) => m.featured)
      : currentGallery.memories;

  return (
    <section id="sponsors-gallery">
      <div id="sponsors" className="ep-sponsors">
        <div className="sponsor-main-section">
          <div
            className="orb-glow orb-1"
            style={{
              transform: `translate(${cursorPos.x * 0.02}px, ${cursorPos.y * 0.02}px)`,
            }}
          />
          <div
            className="orb-glow orb-2"
            style={{
              transform: `translate(${-cursorPos.x * 0.02}px, ${cursorPos.y * 0.02}px)`,
            }}
          />

          <div className="sponsor-container">
            <div className="hero-section">
              <SectionHeader
                badge="Partnership Opportunity"
                title="Want to"
                gradientText="Sponsor Us?"
                subtitle="Reach hundreds of students and innovators by partnering with HackOverflow 4.0."
              />

              <div className="cta-buttons">
                <a
                  className="cta-btn cta-primary"
                  href="/docs/sponsorBrochure.pdf"
                  download
                >
                  Download Brochure
                </a>
                <a
                  className="cta-btn cta-secondary"
                  href="mailto:hackoverflow@mes.ac.in"
                >
                  Email Us
                </a>
              </div>
            </div>

            <div className="stats-grid">
              {sponsorStatsData.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <span className="stat-number">{stat.number}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <h2 className="section-title">
              Why <span className="gradient-text">Partner With Us?</span>
            </h2>
            <div className="benefits-grid">
              {sponsorBenefitsData.map((b) => (
                <div
                  key={b.id}
                  className="benefit-card"
                  style={{
                    borderColor: hoveredBenefit === b.id ? b.color : undefined,
                  }}
                  onMouseEnter={() => setHoveredBenefit(b.id)}
                  onMouseLeave={() => setHoveredBenefit(null)}
                >
                  <span className="benefit-icon">{b.icon}</span>
                  <h3 className="benefit-title">{b.title}</h3>
                  <p className="benefit-desc">{b.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="simple-header">Our Sponsors</h2>
            <div className="our-sponsors-grid">
              {ourSponsorsData.map((s) => (
                <div
                  key={s.id}
                  className="our-sponsor-card"
                  data-aos={s.effect}
                >
                  <div className="sponsor-role-label">
                    {s.SubSponsorcategory}
                  </div>
                  <div className="sponsor-logo-wrapper">
                    <Image
                      src={s.image}
                      alt={s.name || "Sponsor"}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <h2 className="simple-header">Past Sponsors</h2>
            <div className="marquee-container">
              <div className="marquee-track">
                {[...pastSponsorsData, ...pastSponsorsData].map((s, i) => (
                  <div key={i} className="marquee-item">
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "block",
                        width: "100%",
                        height: "100%",
                        position: "relative",
                      }}
                    >
                      <Image
                        src={s.image}
                        alt="Past Sponsor"
                        fill
                        style={{ objectFit: "contain" }}
                      />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="gallery" className="ep-gallery">
        <div className="gallery-section">
          <div className="gallery-container">
            <SectionHeader
              badge="Journey Through Time"
              title="HackOverflow"
              gradientText=" Memories"
              subtitle="Relive the moments that defined innovation"
            />

            <div className="year-selector">
              {(["1.0", "2.0", "3.0", "4.0"] as GalleryYearKey[]).map((year) => (
                <button
                  key={year}
                  className={`year-btn ${selectedYear === year ? "active" : ""}`}
                  onClick={() => {
                    setSelectedYear(year);
                    setShowAll40(false);
                  }}
                >
                  HackOverflow {year}
                  <div style={{ fontSize: "0.7rem", opacity: 0.8 }}>
                    {galleryData[year].year}
                  </div>
                </button>
              ))}
            </div>

            <div className="year-info">
              <div className="year-theme">
                {'"'}
                {currentGallery.theme}
                {'"'}
              </div>

              <div className="year-stats">
                <div>
                  <span className="stat-number">
                    {currentGallery.stats.participants}
                  </span>
                  <div className="stat-label">Participants</div>
                </div>
                <div>
                  <span className="stat-number">
                    {currentGallery.stats.projects}
                  </span>
                  <div className="stat-label">Projects</div>
                </div>
                <div>
                  <span className="stat-number">
                    {currentGallery.stats.hours}
                  </span>
                  <div className="stat-label">Hours</div>
                </div>
              </div>
            </div>

            <div className="day-grid">
              {days.map((day) => (
                <div key={day} className="day-column">
                  {memories
                    .filter((m) => m.day === day)
                    .map((m) => (
                      <div key={m.id} className="immersive-card">
                        <Image
                          src={m.image}
                          alt={`${m.title} - ${m.desc}`}
                          fill
                          className="immersive-image"
                          style={{ objectFit: "cover" }}
                        />
                        <div className="overlay">
                          <small style={{ color: m.color }}>{m.time}</small>
                          <h3>{m.title}</h3>
                          <p>{m.desc}</p>
                        </div>
                      </div>
                    ))}
                </div>
              ))}
            </div>

            {selectedYear === "4.0" && (
              <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
                <button
                  className="year-btn active"
                  onClick={() => setShowAll40((prev) => !prev)}
                >
                  {showAll40
                    ? "Show Highlights (6 Photos)"
                    : "View All 60 Timeline Photos (20 per Day)"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
