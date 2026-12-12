"use client";

import Image from "next/image";
import { Linkedin, Twitter, Github, Mail } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import {
  principalData,
  facultyCoordinatorData,
  leadsData,
  headsData,
  WorkforceMember,
} from "../editionData";

const TeamCard = ({ member }: { member: WorkforceMember }) => (
  <div className="team-card">
    <div className="team-avatar">
      <Image
        src={member.image}
        alt={member.name}
        width={120}
        height={120}
        className="team-avatar-img"
      />
    </div>
    <h3 className="team-name">{member.name}</h3>
    <p className="team-role">{member.role}</p>
    <p className="team-bio">{member.bio}</p>
    <div className="team-socials">
      {member.socials.linkedin && (
        <a href={member.socials.linkedin} className="social-link">
          <Linkedin size={18} />
        </a>
      )}
      {member.socials.twitter && (
        <a href={member.socials.twitter} className="social-link">
          <Twitter size={18} />
        </a>
      )}
      {member.socials.github && (
        <a href={member.socials.github} className="social-link">
          <Github size={18} />
        </a>
      )}
      {member.socials.email && (
        <a
          href={`mailto:${member.socials.email}`}
          className="social-link"
          aria-label={`Email ${member.name}`}
        >
          <Mail size={18} />
        </a>
      )}
    </div>
  </div>
);

export default function Team() {
  return (
    <section id="teams" className="ep-teams">
      <div className="team-section">
        <div className="team-container">
          <SectionHeader
            badge="Our Team"
            title="Meet Our"
            gradientText="Workforce"
            subtitle="Innovators, dreamers, and builders creating the future"
            className="team-header-spacer"
          />

          <div className="team-level">
            <div className="section-head">
              <div className="section-title">Principal</div>
              <div className="section-divider" />
            </div>
            <div className="principle-grid">
              {principalData.map((m, i) => (
                <TeamCard key={i} member={m} />
              ))}
            </div>
          </div>

          <div className="team-level">
            <div className="section-head">
              <div className="section-title">Faculty Coordinators</div>
              <div className="section-divider" />
            </div>
            <div className="faculty-grid">
              {facultyCoordinatorData.map((m, i) => (
                <TeamCard key={i} member={m} />
              ))}
            </div>
          </div>

          <div className="team-level">
            <div className="section-head">
              <div className="section-title">Leads</div>
              <div className="section-divider" />
            </div>
            <div className="leads-grid">
              {leadsData.map((m, i) => (
                <TeamCard key={i} member={m} />
              ))}
            </div>
          </div>

          <div className="team-level">
            <div className="section-head">
              <div className="section-title">Heads</div>
              <div className="section-divider" />
            </div>
            <div className="heads-grid">
              {headsData.map((m, i) => (
                <TeamCard key={i} member={m} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
