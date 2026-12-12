"use client";

import SectionHeader from "@/components/SectionHeader";
import { winnersList } from "../editionData";

export default function Winners() {
  return (
    <section id="winners" className="ep-winners">
      <div className="winners-section">
        <div className="winners-container">
          <SectionHeader
            badge="Hall of Fame"
            title="HackOverflow"
            gradientText="Winners"
            subtitle="Celebrating the innovators and champions of HackOverflow"
          />

          <div className="winners-grid">
            {winnersList.map((winner) => (
              <div key={winner.place} className="winner-card" data-aos="fade-up">
                <span
                  className="winner-place"
                  style={{
                    color: winner.accent,
                    borderColor: `${winner.accent}55`,
                  }}
                >
                  {winner.place}
                </span>
                <h3 className="winner-team">{winner.team}</h3>
                <div className="winner-project">{winner.project}</div>
                <p className="winner-track">{winner.track}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
