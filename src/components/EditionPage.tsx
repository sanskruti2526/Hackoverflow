"use client";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "./styles/edition-global.css";
import Overview from "./sections/Overview";
import Themes from "./sections/Themes";
import Schedule from "./sections/Schedule";
import Prizes from "./sections/Prizes";
import Winners from "./sections/Winners";
import JudgesMentors from "./sections/JudgesMentors";
import Team from "./sections/Team";
import SponsorsGallery from "./sections/SponsorsGallery";

export default function EditionPage() {
  useEffect(() => { AOS.init({ duration: 1000 }); }, []);
  return (
    <div className="edition-page-root">
      <Overview />
      <Themes />
      <Schedule />
      <Prizes />
      <Winners />
      <JudgesMentors />
      <Team />
      <SponsorsGallery />
    </div>
  );
}