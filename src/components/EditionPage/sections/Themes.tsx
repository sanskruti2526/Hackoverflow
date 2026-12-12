"use client";

import { useEffect, useState } from "react";
import SectionHeader from "@/components/SectionHeader";

export default function Themes() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="theme" className="ep-themes">
      <div className="themes-section">
        <div className="themes-container">
          <SectionHeader
            badge=""
            title="Hackoverflow"
            gradientText="Theme"
            subtitle="The moment you've been waiting for."
          />

          <div className="">
            {!showVideo ? (
              <div className={`animated-text ${showVideo ? "fade-out" : ""}`}>
                THEME REVEALING ...
              </div>
            ) : (
              <video
                autoPlay
                loop
                muted
                playsInline
                className={`theme-video ${showVideo ? "show" : ""}`}
              >
                <source
                  src="/images/Theme/citywebsite0000-0180-1.mp4"
                  type="video/mp4"
                />
              </video>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
