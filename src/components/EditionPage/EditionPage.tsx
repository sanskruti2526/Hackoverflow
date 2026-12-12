"use client";

import "@/styles/edition-global.css";
import Overview from "./sections/Overview";
import Themes from "./sections/Themes";
import Schedule from "./sections/Schedule";
import Prizes from "./sections/Prizes";
import Winners from "./sections/Winners";
import JudgesMentors from "./sections/JudgesMentors";
import Team from "./sections/Team";
import SponsorsGallery from "./sections/SponsorsGallery";

export default function EditionPage() {
  return (
    <div className="edition-page-root">
      {/* 01. Overview and stats */}
      <Overview />

      {/* 02. Themes */}
      <Themes />

      {/* 03. Schedule */}
      <Schedule />

      {/* 04. Prizes */}
      <Prizes />

      {/* 05. Winners */}
      <Winners />

      {/* 06. Judges and mentors */}
      <JudgesMentors />

      {/* 07. Team */}
      <Team />

      {/* 08. Sponsors and gallery */}
      <SponsorsGallery />
    </div>
  );
}
