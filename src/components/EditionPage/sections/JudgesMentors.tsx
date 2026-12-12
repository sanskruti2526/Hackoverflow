"use client";

import Image from "next/image";
import { Linkedin } from "lucide-react";
import { useEffect } from "react";
import SectionHeader from "@/components/SectionHeader";
import { judgesData, mentorsData, JudgeMentorMember } from "../editionData";

const TeamCard = ({ member }: { member: JudgeMentorMember }) => (
  <div className="team-card">
    <div className="team-avatar">
      <Image
        src={member.image}
        alt={member.name}
        fill
        className="team-avatar-img"
      />
    </div>

    <h3 className="team-name">{member.name}</h3>
    <p className="team-role">{member.role}</p>
    <p className="team-bio">{member.description}</p>

    {member.socials?.linkedin && (
      <div className="team-socials">
        <a
          href={member.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-link"
        >
          <Linkedin size={18} />
        </a>
      </div>
    )}
  </div>
);

export default function JudgesMentors() {
  useEffect(() => {
    const cards = document.querySelectorAll(".ep-judges .team-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-card");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="judges" className="ep-judges">
      <div className="team-section">
        <div className="team-container">
          <SectionHeader
            badge="Experts"
            title="Judges &"
            gradientText="Mentors"
          />

          <div className="section-head">
            <div className="section-title">Judges</div>
            <div className="section-divider" />
          </div>

          <div className="judges-grid">
            {judgesData.map((j) => (
              <TeamCard key={j.id} member={j} />
            ))}
          </div>

          <div className="section-head">
            <div className="section-title">Mentors</div>
            <div className="section-divider" />
          </div>

          <div className="mentors-grid">
            {mentorsData.map((m) => (
              <TeamCard key={m.id} member={m} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
