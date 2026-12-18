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
            title="HackOverflow 4.0"
            gradientText="Winners"
            subtitle="Celebrating the winning teams of HackOverflow 4.0 (11th – 13th March 2026)"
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
                <div className="winner-project">{winner.college}</div>
                <ul className="winner-members">
                  {winner.members.map((member) => (
                    <li key={member} className="winner-member-pill">
                      {member}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
