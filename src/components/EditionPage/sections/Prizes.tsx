"use client";

import SectionHeader from "@/components/SectionHeader";
import { prizeTiers } from "../editionData";

export default function Prizes() {
  return (
    <section id="prizes" className="ep-prizes">
      <div className="prizes-section">
        <div className="prizes-container">
          <SectionHeader
            badge="Rewards"
            title="Exciting"
            gradientText="Prizes"
            subtitle="Compete for a ₹2,00,000+ prize pool, exclusive swags, and recognition"
          />

          <div className="prizes-grid">
            {prizeTiers.map((tier) => (
              <div key={tier.rank} className="prize-card" data-aos="fade-up">
                <span
                  className="prize-badge"
                  style={{
                    color: tier.accent,
                    borderColor: `${tier.accent}55`,
                  }}
                >
                  {tier.badge}
                </span>
                <h3 className="prize-rank">{tier.rank}</h3>
                <div className="prize-reward">{tier.reward}</div>
                <p className="prize-perks">{tier.perks}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
