"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";
import { Linkedin, Twitter, Github, Mail } from "lucide-react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  gradientText?: string;
  subtitle?: string;
  className?: string;
  id?: string;
  align?: "left" | "center" | "right";
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  gradientText,
  subtitle,
  className = "",
  id,
  align = "center",
}) => {
  return (
    <div
      className={`section-header-wrapper ${className}`}
      id={id}
      style={{ textAlign: align }}
    >
      {badge && <span className="common-badge">{badge}</span>}
      <h2 className="common-title">
        {title}{" "}
        {gradientText && (
          <span className="common-gradient-text">{gradientText}</span>
        )}
      </h2>
      {subtitle && (
        <p
          className="common-subtitle"
          style={{ margin: align === "center" ? "0 auto" : "0" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

/* ---------------- SCHEDULE TYPES & DATA ---------------- */
type ScheduleEventType =
  | "registration"
  | "break"
  | "ceremony"
  | "setup"
  | "start"
  | "coding"
  | "networking"
  | "judging"
  | "submission"
  | "Banner"
  | "end"
  | "certificate";

interface ScheduleEvent {
  time: string;
  event: string;
  icon: string;
  type: ScheduleEventType;
}

type DayKey = 1 | 2 | 3;

/* ---------------- JUDGES & MENTORS TYPES ---------------- */
interface JudgeMentorMember {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
  socials?: {
    linkedin?: string;
  };
}

/* ---------------- TEAM TYPES ---------------- */
interface WorkforceMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
}

/* ---------------- SPONSORS TYPES ---------------- */
interface SponsorItem {
  id: number;
  name?: string;
  image: string;
  link: string;
  effect?: string;
  SubSponsorcategory?: string;
}

/* ---------------- GALLERY TYPES ---------------- */
type YearKey = "1.0" | "2.0" | "3.0";
type GalleryDay = 1 | 2 | 3;

interface Memory {
  id: number;
  day: GalleryDay;
  title: string;
  desc: string;
  time: string;
  image: string;
  color: string;
}

interface YearData {
  year?: string;
  title: string;
  theme: string;
  stats: {
    participants: string;
    projects: string;
    hours: number;
  };
  memories: Memory[];
}

type GalleryData = Record<YearKey, YearData>;

/* ---------------- PRIZES & WINNERS PLACEHOLDER TYPES ---------------- */
interface PrizeTier {
  rank: string;
  badge: string;
  reward: string;
  perks: string;
  accent: string;
}

interface WinnerEntry {
  place: string;
  team: string;
  project: string;
  track: string;
  accent: string;
}

export default function EditionPage() {
  /* Themes state */
  const [showVideo, setShowVideo] = useState(false);

  /* Schedule state */
  const [activeDay, setActiveDay] = useState<DayKey>(1);

  /* Sponsors state */
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);

  /* Gallery state */
  const [selectedYear, setSelectedYear] = useState<YearKey>("3.0");

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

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

  useEffect(() => {
    const move = (e: MouseEvent) =>
      setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  /* ---------------- SCHEDULE DATA ---------------- */
  const scheduleData: Record<DayKey, ScheduleEvent[]> = {
    1: [
      { time: "11:00 AM", event: "Check In", icon: "🎫", type: "registration" },
      { time: "12:00 PM - 1:00 PM", event: "Lunch", icon: "🍽️", type: "break" },
      { time: "1:00 PM - 2:00 PM", event: "Banner Reveal", icon: "📢 ", type: "Banner" },
      { time: "2:00 PM - 4:00 PM", event: "Orientation & Opening Ceremony", icon: "🎤", type: "ceremony" },
      { time: "4:00 PM - 5:00 PM", event: "Lab Allotment", icon: "🏢", type: "setup" },
      { time: "5:00 PM - 8:00 PM", event: "Hackathon Begins", icon: "🚀", type: "start" },
      { time: "8:00 PM - 9:00 PM", event: "Dinner", icon: "🍴", type: "break" },
      { time: "9:00 PM Onwards", event: "Coding", icon: "💻", type: "coding" },
    ],
    2: [
      { time: "8:00 AM - 9:00 AM", event: "Breakfast", icon: "☕", type: "break" },
      { time: "9:00 AM - 1:00 PM", event: "Coding [ In between Judging Round 1 ]", icon: "💻", type: "coding" },
      { time: "1:00 PM - 2:00 PM", event: "Lunch", icon: "🍽️", type: "break" },
      { time: "2:00 PM - 6:00 PM", event: "Coding [ In between Judging Round 2 ]", icon: "💻", type: "coding" },
      { time: "6:00 PM - 8:00 PM", event: "Dinner", icon: "🍴", type: "break" },
      { time: "8:00 PM - 11:00 PM", event: "Networking & Jamming Session", icon: "🎶", type: "networking" },
      { time: "11:00 PM - 7:00 AM", event: "Coding", icon: "💻", type: "coding" },
    ],
    3: [
      { time: "7:00 AM - 8:00 AM", event: "Project & Code Submission", icon: "📤", type: "submission" },
      { time: "8:00 AM - 9:00 AM", event: "Breakfast", icon: "☕", type: "break" },
      { time: "9:00 AM - 11:00 AM", event: "Judging Round 3", icon: "⚖️", type: "judging" },
      { time: "11:30 AM - 1:00 PM", event: "Lunch", icon: "🍽️", type: "break" },
      { time: "1:00 PM - 3:00 PM", event: "Final Evaluation", icon: "🏆", type: "ceremony" },
      { time: "3:30 PM - 5:00 PM", event: "Closing Ceremony", icon: "🎉", type: "ceremony" },
      { time: "5:00 PM - 5:30 PM", event: "Certificate Distribution", icon: "📜", type: "certificate" },
      { time: "6:00 PM Onwards", event: "Check Out", icon: "👋", type: "end" },
    ],
  };

  const getEventColor = (type: ScheduleEventType) => {
    const colors: Record<ScheduleEventType, string> = {
      registration: "#e75829",
      break: "#FFD47C",
      ceremony: "#e75829",
      setup: "#F2A03D",
      start: "#e75829",
      coding: "#F2A03D",
      networking: "#FFD47C",
      judging: "#e75829",
      submission: "#e75829",
      end: "#FFD47C",
      Banner: "#F2A03D",
      certificate: "#e75829",
    };
    return colors[type];
  };

  /* ---------------- PRIZES PLACEHOLDER DATA ---------------- */
  const prizeTiers: PrizeTier[] = [
    {
      rank: "1st Place",
      badge: "🏆 Winner",
      reward: "Grand Prize",
      perks: "Cash prize from the ₹100000+ prize pool, trophy, certificates & swags.",
      accent: "#FCB216",
    },
    {
      rank: "2nd Place",
      badge: "🥈 1st Runner Up",
      reward: "Runner-Up Prize",
      perks: "Cash prize, trophy, certificates & exclusive HackOverflow goodies.",
      accent: "#E85D24",
    },
    {
      rank: "3rd Place",
      badge: "🥉 2nd Runner Up",
      reward: "Track & Merit Prize",
      perks: "Cash prize, trophy, certificates & sponsor swags for top innovators.",
      accent: "#D91B57",
    },
  ];

  /* ---------------- WINNERS PLACEHOLDER DATA ---------------- */
  const winnersList: WinnerEntry[] = [
    {
      place: "1st Place",
      team: "To Be Announced",
      project: "HackOverflow 4.0 Grand Finale",
      track: "Overall Winner",
      accent: "#FCB216",
    },
    {
      place: "2nd Place",
      team: "To Be Announced",
      project: "HackOverflow 4.0 Grand Finale",
      track: "First Runner Up",
      accent: "#E85D24",
    },
    {
      place: "3rd Place",
      team: "To Be Announced",
      project: "HackOverflow 4.0 Grand Finale",
      track: "Second Runner Up",
      accent: "#D91B57",
    },
  ];

  /* ---------------- JUDGES & MENTORS DATA ---------------- */
  const judges: JudgeMentorMember[] = [
    {
      id: 1,
      name: "PRASAD SAWANT",
      role: "Judge",
      description: "Former Co-Founder, Letsupgrade Lead AI Mumbai",
      image: "/images/judges&Mentor/judges.png",
      socials: { linkedin: "https://www.linkedin.com/in/prasadsawant" },
    },
    {
      id: 2,
      name: "ANAND MEHTA",
      role: "Judge",
      description: "Senior Specialist Finops, NASDAQ AWS Community Builder",
      image: "/images/judges&Mentor/Judges2.png",
      socials: { linkedin: "https://www.linkedin.com/in/anandmehta" },
    },
    {
      id: 3,
      name: "NIKITA GANDHI",
      role: "Judge",
      description: "Technical Program Manager, Google",
      image: "/images/judges&Mentor/Judges4.png",
      socials: { linkedin: "https://www.linkedin.com/in/nikita-gandhi" },
    },
  ];

  const mentors: JudgeMentorMember[] = [
    {
      id: 1,
      name: "Vinayak Sawant",
      role: "Mentor",
      description: "Technical Head Of Hackoverflow 3.0",
      image: "/images/judges&Mentor/Mentor1.jpeg",
      socials: { linkedin: "https://www.linkedin.com/in/vinayaksawant" },
    },
    {
      id: 2,
      name: "Vedansh Goyal",
      role: "Mentor",
      description: "TECHhelp4U Community Founder",
      image: "/images/judges&Mentor/Mentor2.png",
      socials: { linkedin: "https://www.linkedin.com/in/vedansh-goyal" },
    },
    {
      id: 3,
      name: "Swapnil Chavan",
      role: "Mentor",
      description: "CSI Developer Head",
      image: "/images/judges&Mentor/Mentor3.png",
      socials: { linkedin: "https://www.linkedin.com/in/swapnil-chavan" },
    },
    {
      id: 4,
      name: "Nirav Thakur",
      role: "Mentor",
      description: "Freelancer",
      image: "/images/judges&Mentor/Mentor4.png",
      socials: { linkedin: "https://www.linkedin.com/in/niravcanv" },
    },
  ];

  /* ---------------- TEAM DATA ---------------- */
  const principle: WorkforceMember[] = [
    {
      name: "Dr. Jagdish W. Bakal",
      role: "Principal",
      image: "/images/Team/Jagdish W. Bakal.jpeg",
      bio: " Principal of MES's Pillai College of Engineering, providing visionary leadership and unwavering support to Hackoverflow.",
      socials: {
        linkedin: "https://www.linkedin.com/in/jagdish-bakal-0508/",
        email: "jagdishbakal@mes.ac.in",
      },
    },
  ];

  const facultyCoordinator: WorkforceMember[] = [
    {
      name: "Prof. Rutvij Mane",
      role: "Faculty Coordinator",
      image: "/images/Team/Rutvij Mane.jpeg",
      bio: "Academic mentor and technical advisor",
      socials: {
        linkedin:
          " https://www.linkedin.com/in/rutvij-mahendra-mane-0500621b0?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        email: "rutvijmane@mes.ac.in",
      },
    },
    {
      name: "Dr. Rajashree Gadhave",
      role: "Head of Computer Department",
      image: "/images/Team/Rajashree Gadhave.jpeg",
      bio: "Guiding Hackoverflow with vision & experience",
      socials: {
        linkedin: "",
        email: "rgadhave@mes.ac.in",
      },
    },
    {
      name: "Prof. Pradnya Patil",
      role: "Faculty Coordinator",
      image: "/images/Team/Pradnya Patil.jpeg",
      bio: "Driving innovation and student collaboration",
      socials: {
        linkedin: "",
        email: "pchavarkar@mes.ac.in",
      },
    },
  ];

  const leads: WorkforceMember[] = [
    {
      name: "Darin Peringalloor",
      role: "Hackoveflow 4.0 Lead",
      image: "/images/Team/Darin.jpeg",
      bio: "Driving strategic vision and unified team execution",
      socials: {
        linkedin: " https://www.linkedin.com/in/darin-peringalloor",
        github: "https://github.com/DarinJoy",
      },
    },
    {
      name: "Sampriti Dogra",
      role: "Hackoveflow 4.0 Lead",
      image: "/images/Team/Sampriti Dogra.jpeg",
      bio: "Aligning diverse teams toward a singular, high-impact goal",
      socials: {
        linkedin: " https://www.linkedin.com/in/sampriti-dogra",
        github: "https://github.com/sampriti-9",
      },
    },
  ];

  const heads: WorkforceMember[] = [
    {
      name: "Parth Bhoir",
      role: "Event Head",
      image: "/images/Team/Parth Bhoir.jpeg",
      bio: "Managing logistics and event-day workflow",
      socials: {
        linkedin: "https://in.linkedin.com/in/parth-bhoir-781727289",
        github: "https://github.com/Parthb56",
      },
    },
    {
      name: "Chetan Jadhav",
      role: "Technical Head",
      image: "/images/Team/Chetan Jadhav.jpeg",
      bio: "Building digital platforms and stage tech",
      socials: {
        linkedin: "https://www.linkedin.com/in/iamchetanjadhav",
        github: "https://github.com/iamchetanjadhav",
      },
    },
    {
      name: "Rohan Gharat",
      role: "Media Head",
      image: "/images/Team/Rohan Gharat.jpeg",
      bio: "Capturing moments and managing social presence",
      socials: { linkedin: "", github: "https://github.com/rohansg22hcompe-blip" },
    },
    {
      name: "Aayush Gunjal",
      role: "Management Head",
      image: "/images/Team/Aayush Gunjal.jpeg",
      bio: "Coordinating participants, judges, and mentors",
      socials: {
        linkedin: "http://linkedin.com/in/aayushgunjal",
        github: "http://github.com/AayushGunjal",
      },
    },
    {
      name: "Aarya Karpe",
      role: "Graphics Head",
      image: "/images/Team/Aarya Karpe.png",
      bio: "Crafting visual identity and promotional assets",
      socials: {
        linkedin: "linkedin.com/in/aarya-karpe-b88b4b312",
        github: "github.com/aaryakarpe",
      },
    },
    {
      name: "Ashutosh Chavan",
      role: "Finance Head",
      image: "/images/Team/Ashutosh Chavan.jpeg",
      bio: "Managing funds to keep the hackathon running smoothly",
      socials: {
        github: "https://github.com/Ashutosh-Chavan",
        linkedin: "https://www.linkedin.com/in/ashutosh-chavan2212",
      },
    },
    {
      name: "Midhun Mohandas",
      role: "PR/BD Head",
      image: "/images/Team/Midhun Mohandas.jpeg",
      bio: "Building communities and outreach",
      socials: {
        linkedin:
          "https://www.linkedin.com/in/midhun-mohandas-684a07283?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        github: "https://github.com/student-midhun",
      },
    },
    {
      name: "Richa Shringarpure",
      role: "Documentation Head",
      image: "/images/Team/Richa Shrungarpure.png",
      bio: "Handling permissions, letters, and official records",
      socials: {
        linkedin: "https://www.linkedin.com/me?trk=p_mwlite_feed-secondary_nav",
        github: "https://github.com/RichaShringarpure",
      },
    },
    {
      name: "Vedanti Patil",
      role: "Decor Head",
      image: "/images/Team/Vedanti Patil.jpeg",
      bio: "Designing aesthetics and immersive event environments",
      socials: {
        linkedin: "www.linkedin.com/in/vedanti-patil-2004vp",
        github: "https://github.com/V0630",
      },
    },
    {
      name: "Sharayu Patil",
      role: "Decor Head",
      image: "/images/Team/Sharayu Patil.jpeg",
      bio: "Visualizing themes and crafting immersive decor",
      socials: {
        linkedin: "https://www.linkedin.com/in/sharayupatil2624",
        github: "https://github.com/Sharayu2624",
      },
    },
    {
      name: "Chetan Jadhav",
      role: "Publicity Head",
      image: "/images/Team/Chetan Jadhav.jpeg",
      bio: "Driving reach and maximizing participation",
      socials: {
        linkedin: "https://www.linkedin.com/in/iamchetanjadhav",
        github: "https://github.com/iamchetanjadhav",
      },
    },
    {
      name: "Aayush Gunjal",
      role: "Publicity Head",
      image: "/images/Team/Aayush Gunjal.jpeg",
      bio: "Expanding reach and driving high impact registrations",
      socials: {
        linkedin: "http://linkedin.com/in/aayushgunjal",
        github: "http://github.com/AayushGunjal",
      },
    },
    {
      name: "Saksham Tiwari",
      role: "Outreach Head",
      image: "/images/Team/Saksham Tiwari.jpeg",
      bio: "Doing Outreah and PR for the event",
      socials: {
        linkedin: "https://www.linkedin.com/in/saksham-tiwari1512",
        github: "https://github.com/Saksham-Tiwar",
      },
    },
    {
      name: "Advait Patil",
      role: "Motion Graphics Head",
      image: "/images/Team/Advait Patil.jpeg",
      bio: "Creating engaging motion graphics and visual content",
      socials: {
        linkedin: "https://www.linkedin.com/in/advait-patil-236aa82b5",
        github: "https://github.com/ady6615",
      },
    },
  ];

  /* ---------------- SPONSORS DATA ---------------- */
  const ourSponsors: SponsorItem[] = [
    { id: 1, name: "aecc_global", image: "/images/Sponsors/aeccWhite.png", link: "#", effect: "fade-up", SubSponsorcategory: "Platinum Sponsor" },
    { id: 2, name: "osen", image: "/images/Sponsors/osenSponsor.png", link: "#", effect: "fade-up", SubSponsorcategory: "Gold Sponsor" },
    { id: 3, name: "imperial", image: "/images/Sponsors/imperialSponsor.png", link: "#", effect: "fade-up", SubSponsorcategory: "General Sponsor" },
    { id: 4, name: "IMFS", image: "/images/Sponsors/imfsWhite.png", link: "#", effect: "fade-up", SubSponsorcategory: "Platinum Sponsor" },
    { id: 5, name: "Sumago", image: "/images/Sponsors/sumagoSponsor.png", link: "#", effect: "fade-up", SubSponsorcategory: "Platinum Sponsor" },
    { id: 6, name: "Studyin", image: "/images/Sponsors/studyin.png", link: "#", effect: "fade-up", SubSponsorcategory: "Silver Sponsor" },
    { id: 7, name: "Upthrust", image: "/images/Sponsors/upthrustSponsor.png", link: "#", effect: "fade-up", SubSponsorcategory: "Gaming Partner" },
    { id: 8, name: "Besides", image: "/images/Sponsors/BSidesMumbaiWhite.png", link: "#", effect: "fade-up", SubSponsorcategory: "Merchandise Partner" },
    { id: 9, name: "Sakal", image: "/images/Sponsors/sakal.png", link: "#", effect: "fade-up", SubSponsorcategory: "Media Partner" },
    { id: 10, name: "Reva Technologies", image: "/images/Sponsors/reva.png", link: "#", effect: "fade-up", SubSponsorcategory: "Our Sponsor" },
    { id: 11, name: "Tech help 4 u", image: "/images/Sponsors/techhelp.png", link: "#", effect: "fade-up", SubSponsorcategory: "Community Partner" },
    { id: 12, name: "A1 Bites", image: "/images/Sponsors/a1bites.png", link: "#", effect: "fade-up", SubSponsorcategory: "Food Partner" },
    { id: 13, name: "Languify", image: "/images/Sponsors/Languify.png", link: "#", effect: "fade-up", SubSponsorcategory: "Education Partner" },
    { id: 14, name: "Golden Oriole Education", image: "/images/Sponsors/goldenoriolenew.png", link: "#", effect: "fade-up", SubSponsorcategory: "General Sponsor" },
  ];

  const pastSponsors: SponsorItem[] = [
    { id: 1, image: "/images/Sponsors/devfolioWhite.png", link: "https://devfolio.co/" },
    { id: 2, image: "/images/Sponsors/polygonWhite.png", link: "https://polygon.technology/" },
    { id: 3, image: "/images/Sponsors/imfsWhite.png", link: "https://www.imfs.co.in/" },
    { id: 4, image: "/images/Sponsors/AMstudy.png", link: "https://amstudyabroad.com/" },
    { id: 5, image: "/images/Sponsors/apptech.png", link: "https://www.aptechlearning.com/" },
    { id: 6, image: "/images/Sponsors/BSidesMumbaiWhite.png", link: "https://www.bsidesmumbai.in/" },
    { id: 7, image: "/images/Sponsors/bobbleWhite.png", link: "https://www.bobble.ai/" },
    { id: 8, image: "/images/Sponsors/BlueStarSponsor.png", link: "https://www.bluestarindia.com/" },
    { id: 9, image: "/images/Sponsors/parnika.png", link: "https://theparnika.com/" },
    { id: 10, image: "/images/Sponsors/quillbotWhite.png", link: "https://quillbot.com/" },
    { id: 11, image: "/images/Sponsors/unloxblack.png", link: "https://www.unlox.com/" },
    { id: 12, image: "/images/Sponsors/tvsWhite.png", link: "https://www.tvsmotor.com/" },
    { id: 13, image: "/images/Sponsors/replitWhite.png", link: "https://replit.com/" },
    { id: 14, image: "/images/Sponsors/solanaWhite.png", link: "https://solana.com/" },
  ];

  const sponsorStats = [
    { number: "500+", label: "Participants", icon: "👥" },
    { number: "85+", label: "Projects", icon: "💡" },
    { number: "36", label: "Hours", icon: "⏱️" },
    { number: "35+", label: "Colleges", icon: "🎓" },
  ];

  const benefits = [
    { id: 1, icon: "🎯", title: "Brand Visibility", desc: "Get your brand in front of 500+ innovators.", color: "#FCB216" },
    { id: 2, icon: "🤝", title: "Talent Pipeline", desc: "Connect with top engineering talent.", color: "#E85D24" },
    { id: 3, icon: "📢", title: "Marketing Reach", desc: "Wide exposure across campuses & socials.", color: "#D91B57" },
    { id: 4, icon: "🚀", title: "Innovation Access", desc: "Early access to breakthrough ideas.", color: "#63205F" },
    { id: 5, icon: "🌟", title: "Community Impact", desc: "Support the next generation of builders.", color: "#FCB216" },
    { id: 6, icon: "📊", title: "Thought Leadership", desc: "Position your brand as a tech leader.", color: "#E85D24" },
  ];

  /* ---------------- GALLERY DATA ---------------- */
  const galleryData: GalleryData = {
    "1.0": {
      year: "2023",
      title: "HackOverflow 1.0",
      theme: "The Beginning",
      stats: { participants: "200+", projects: "45+", hours: 36 },
      memories: [
        { id: 1, day: 1, title: "Opening Ceremony", desc: "The journey begins with 250+ passionate minds", time: "Day 1 - Morning", image: "/images/HO 1.0/1.1.png", color: "#FCB216" },
        { id: 2, day: 2, title: "Judging & Mentoring", desc: "Where experience shapes innovation", time: "Day 2 - Afternoon", image: "/images/HO 1.0/1.2.JPG", color: "#D91B57" },
        { id: 3, day: 3, title: "Pitch Perfect", desc: "Months of effort, minutes to impress", time: "Day 3 - Morning", image: "/images/HO 1.0/1.3.JPG", color: "#FCB216" },
        { id: 4, day: 1, title: "Coding Begins", desc: "Ideas turn into code, one line at a time", time: "Day 1 - Evening", image: "/images/HO 1.0/1.4.JPG", color: "#E85D24" },
        { id: 5, day: 2, title: "Networking Night", desc: "Breaking the code and the routine", time: "Day 2 - Night", image: "/images/HO 1.0/1.5.JPG", color: "#63205F" },
        { id: 6, day: 3, title: "Victory", desc: "Celebrating the innovators and winners", time: "Day 3 - Afternoon", image: "/images/HO 1.0/1.6.webp", color: "#E85D24" },
      ],
    },
    "2.0": {
      year: "2024",
      title: "HackOverflow 2.0",
      theme: "Level Up",
      stats: { participants: "250+", projects: "60+", hours: 36 },
      memories: [
        { id: 7, day: 1, title: "Grand Welcome", desc: "A new journey begins with bold ideas and open minds", time: "Day 1 - Morning", image: "/images/HO 2.0/2.1.JPG", color: "#FCB216" },
        { id: 8, day: 2, title: "Judging & Mentoring", desc: "Connections that last a lifetime", time: "Day 2 - Afternoon", image: "/images/HO 2.0/2.2.JPG", color: "#D91B57" },
        { id: 9, day: 3, title: "Final Pitch", desc: "Turning hard work into a powerful story", time: "Day 3 - Morning", image: "/images/HO 2.0/2.3.JPG", color: "#FCB216" },
        { id: 10, day: 1, title: "Hackathon Starts", desc: "The grind begins creativity meets execution", time: "Day 1 - Evening", image: "/images/HO 2.0/2.4.webp", color: "#E85D24" },
        { id: 11, day: 2, title: "Jamming Night", desc: "Because innovation needs a little fun too", time: "Day 2 - Night", image: "/images/HO 2.0/2.5.JPG", color: "#63205F" },
        { id: 12, day: 3, title: "Champions Rise", desc: "New legends are born", time: "Day 3 - Afternoon", image: "/images/HO 2.0/2.6.JPG", color: "#E85D24" },
      ],
    },
    "3.0": {
      year: "2025",
      title: "HackOverflow 3.0",
      theme: "Future Forward",
      stats: { participants: "250+", projects: "62+", hours: 36 },
      memories: [
        { id: 13, day: 1, title: "Inauguration Ceremony", desc: "Where innovators gather and possibilities take shape", time: "Day 1 - Morning", image: "/images/HO 3.0/3.1.JPG", color: "#FCB216" },
        { id: 14, day: 2, title: "Networking & Judging", desc: "Ideas that change the world", time: "Day 2 - Afternoon", image: "/images/HO 3.0/3.2.JPG", color: "#D91B57" },
        { id: 15, day: 3, title: "Grand Finale", desc: "The best minds evaluate brilliance", time: "Day 3 - Morning", image: "/images/HO 3.0/3.3.JPG", color: "#FCB216" },
        { id: 16, day: 1, title: "Coding sprint", desc: "Insights from tech giants", time: "Day 1 - Evening", image: "/images/HO 3.0/3.4.JPG", color: "#E85D24" },
        { id: 17, day: 2, title: "Night of fun", desc: "Not just coding but also fun", time: "Day 2 - Night", image: "/images/HO 3.0/3.5.JPG", color: "#63205F" },
        { id: 18, day: 3, title: "Winner Announcement", desc: "A celebration of innovation and spirit", time: "Day 3 - Afternoon", image: "/images/HO 3.0/3.6.JPG", color: "#E85D24" },
      ],
    },
  };

  const currentGallery = galleryData[selectedYear];
  const galleryDays: GalleryDay[] = [1, 2, 3];
  const memories = currentGallery.memories;

  const JudgeMentorCard = ({ member }: { member: JudgeMentorMember }) => (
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

  const WorkforceCard = ({ member }: { member: WorkforceMember }) => (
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

  return (
    <div className="edition-page-root">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800;900&display=swap");

        /* SHARED SECTION HEADER STYLES */
        .section-header-wrapper {
          margin-bottom: 3.5rem;
          position: relative;
          z-index: 10;
        }
        .common-badge {
          display: inline-block;
          padding: 0.5rem 1.2rem;
          background: rgba(231, 88, 41, 0.15);
          border: 1px solid rgba(231, 88, 41, 0.4);
          border-radius: 50px;
          color: #e75829;
          font-size: 0.85rem;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          backdrop-filter: blur(10px);
        }
        .common-title {
          font-family: 'Poppins', sans-serif;
          font-size: 3.5rem;
          font-weight: 900;
          letter-spacing: -1.5px;
          color: #FFFFFF;
          margin-bottom: 0.8rem;
          line-height: 1.1;
        }
        .common-gradient-text {
          background: linear-gradient(90deg, #FCB216 0%, #E85D24 35%, #D91B57 70%, #63205F 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .common-subtitle {
          font-size: 1rem;
          color: #B0B0B0;
          max-width: 620px;
          line-height: 1.6;
        }
        @media (max-width: 768px) {
          .common-title { font-size: 2rem; letter-spacing: -0.5px; }
          .common-subtitle { font-size: 0.85rem; padding: 0 1rem; }
        }
        @media (max-width: 480px) {
          .common-title { font-size: 1.6rem; }
        }

        /* 1. OVERVIEW SECTION */
        .ep-overview {
          --brand-gradient: linear-gradient(90deg, #FCB216 0%, #E85D24 35%, #D91B57 70%, #63205F 100%);
          --text-white: #FFFFFF;
          --text-gray: #B0B0B0;
        }
        .ep-overview .about-section {
          padding: 100px 1rem;
          position: relative;
          overflow: hidden;
          background-color: #0F0F0F;
        }
        .ep-overview .container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .ep-overview .row {
          display: flex;
          flex-wrap: wrap;
          margin: 0 -15px;
          align-items: center;
        }
        .ep-overview .col-left,
        .ep-overview .col-right {
          padding: 0 15px;
          width: 100%;
        }
        @media (min-width: 992px) {
          .ep-overview .col-left,
          .ep-overview .col-right {
            width: 50%;
          }
          .ep-overview .col-left {
            margin-bottom: 0;
          }
        }
        .ep-overview .col-left {
          margin-bottom: 3rem;
        }
        .ep-overview .about-subtitle {
          font-family: 'Poppins', sans-serif;
          font-size: 1.2rem;
          font-weight: 600;
          letter-spacing: 4px;
          color: #FCB216;
          margin-bottom: 10px;
          text-transform: uppercase;
        }
        .ep-overview .about-title {
          font-family: 'Poppins', sans-serif;
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.1;
          color: var(--text-white);
          margin-bottom: 30px;
        }
        .ep-overview .gradient-text {
          background: var(--brand-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .ep-overview .big-glitch {
          display: inline-block;
          transition: transform 0.3s ease;
        }
        .ep-overview .big-glitch:hover {
          transform: scale(1.02) skewX(-5deg);
          text-shadow: 2px 2px 0px #FCB216;
        }
        .ep-overview .decoration-line {
          width: 100px;
          height: 6px;
          background: var(--brand-gradient);
          border-radius: 3px;
        }
        .ep-overview .glass-pane {
          position: relative;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 40px;
          border-radius: 4px;
          box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
          transform: translate3d(0, 0, 0);
        }
        .ep-overview .about-text {
          font-family: 'Poppins', sans-serif;
          font-size: 1.1rem;
          color: var(--text-gray);
          line-height: 1.8;
          margin-bottom: 20px;
        }
        .ep-overview .about-text strong {
          color: var(--text-white);
          font-weight: 700;
        }
        .ep-overview .highlight-gold { color: #FCB216; font-weight: 600; }
        .ep-overview .highlight-orange { color: #E85D24; font-weight: 600; }
        .ep-overview .highlight-pink { color: #D91B57; font-weight: 600; }
        .ep-overview .corner-marker {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid #E85D24;
          transition: all 0.3s ease;
        }
        .ep-overview .top-left {
          top: -2px;
          left: -2px;
          border-right: none;
          border-bottom: none;
        }
        .ep-overview .bottom-right {
          bottom: -2px;
          right: -2px;
          border-left: none;
          border-top: none;
        }
        .ep-overview .glass-pane:hover .corner-marker {
          width: 100%;
          height: 100%;
          opacity: 0.1;
          background: var(--brand-gradient);
        }
        .ep-overview .stats-row {
          display: flex;
          gap: 30px;
          margin-top: 30px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .ep-overview .stat-item {
          display: flex;
          flex-direction: column;
        }
        .ep-overview .stat-number {
          display: block;
          font-size: 1.8rem;
          font-weight: 800;
          color: var(--text-white);
        }
        .ep-overview .stat-label {
          font-size: 0.85rem;
          color: #FCB216;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        @media (max-width: 991px) {
          .ep-overview .about-title { font-size: 2.5rem; }
          .ep-overview .glass-pane { padding: 30px 20px; margin-top: 40px; }
          .ep-overview .stats-row { justify-content: space-between; gap: 10px; }
        }
        @media (max-width: 576px) {
          .ep-overview .about-title { font-size: 2rem; }
          .ep-overview .about-subtitle { font-size: 1rem; }
          .ep-overview .stats-row { flex-wrap: wrap; }
          .ep-overview .stat-number { font-size: 1.5rem; }
        }

        /* 2. THEMES SECTION */
        .ep-themes .themes-section {
          min-height: 100vh;
          background: #0F0F0F;
          padding: 100px 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ep-themes .themes-container {
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }
        .ep-themes .announcement-box {
          margin-top: 40px;
          background: rgba(255, 255, 255, 0.03);
          border: 2px solid rgba(252, 178, 22, 0.25);
          border-radius: 24px;
          padding: 80px 40px;
          position: relative;
          overflow: hidden;
          min-height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.6s ease;
        }
        .ep-themes .animated-text {
          font-size: 3rem;
          font-weight: 800;
          background: linear-gradient(90deg, #FCB216, #E85D24, #FCB216);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: ep-shine 3s linear infinite;
          opacity: 1;
          transition: opacity 0.8s ease;
        }
        @keyframes ep-shine {
          to { background-position: 200% center; }
        }
        .ep-themes .fade-out { opacity: 0; }
        .ep-themes .theme-video {
          width: 100%;
          border-radius: 20px;
          opacity: 0;
          transform: scale(0.95);
          transition: all 1s ease;
        }
        .ep-themes .theme-video.show {
          opacity: 1;
          transform: scale(1);
        }
        @media (max-width: 768px) {
          .ep-themes .animated-text { font-size: 2rem; }
        }

        /* 3. SCHEDULE SECTION */
        .ep-schedule .schedule-section {
          background: linear-gradient(135deg, #0a0a0a, #121212);
          padding: 4rem 1rem 6rem;
        }
        .ep-schedule .schedule-content {
          max-width: 1200px;
          margin: auto;
        }
        .ep-schedule .day-selector {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }
        .ep-schedule .day-button {
          padding: 0.9rem 2rem;
          border-radius: 12px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.7);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .ep-schedule .day-button.active {
          background: linear-gradient(135deg, #e75829, #F2A03D);
          color: #fff;
          border-color: transparent;
          box-shadow: 0 8px 24px rgba(231,88,41,0.3);
        }
        .ep-schedule .timeline {
          position: relative;
          margin-top: 2rem;
        }
        .ep-schedule .timeline::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(180deg, transparent, rgba(231,88,41,0.4), transparent);
          transform: translateX(-50%);
        }
        .ep-schedule .timeline-item {
          position: relative;
          display: flex;
          align-items: center;
          min-height: 100px;
          margin-bottom: 3rem;
        }
        .ep-schedule .timeline-item:nth-child(odd) { justify-content: flex-start; }
        .ep-schedule .timeline-item:nth-child(even) { justify-content: flex-end; }
        .ep-schedule .timeline-card {
          width: 42%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 16px;
          padding: 1.5rem 1.8rem;
        }
        .ep-schedule .timeline-time {
          font-size: 0.85rem;
          font-weight: 600;
          color: #FFD47C;
          margin-bottom: 0.4rem;
        }
        .ep-schedule .timeline-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #fff;
        }
        .ep-schedule .timeline-node {
          position: absolute;
          left: 50%;
          transform: translate(-50%, 0);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 3px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          background: rgba(0,0,0,0.75);
          z-index: 2;
          box-shadow: 0 0 20px rgba(231,88,41,0.35);
        }
        .ep-schedule .timeline-item:nth-child(odd) .timeline-card { margin-right: auto; }
        .ep-schedule .timeline-item:nth-child(even) .timeline-card { margin-left: auto; }
        @media (max-width: 1024px) {
          .ep-schedule .timeline::before { left: 28px; transform: none; }
          .ep-schedule .timeline-item { justify-content: flex-start !important; padding-left: 80px; }
          .ep-schedule .timeline-card { width: 100%; }
          .ep-schedule .timeline-node { left: 28px; transform: none; }
        }
        @media (max-width: 768px) {
          .ep-schedule .timeline-node { left: 30px; transform: none; }
          .ep-schedule .timeline-item { padding-left: 80px; }
          .ep-schedule .timeline-time { position: relative; left: 0; margin-bottom: 0.5rem; }
        }
        @media (max-width: 480px) {
          .ep-schedule .timeline-card { padding: 1.2rem 1.4rem; }
          .ep-schedule .timeline-title { font-size: 1rem; }
        }

        /* 4. PRIZES & 5. WINNERS SECTIONS (MATCHING EXISTING THEME) */
        .ep-prizes .prizes-section,
        .ep-winners .winners-section {
          background: #0F0F0F;
          padding: 5rem 1.5rem;
          font-family: 'Poppins', sans-serif;
          position: relative;
          overflow: hidden;
        }
        .ep-winners .winners-section {
          background: linear-gradient(135deg, #0a0a0a, #121212);
        }
        .ep-prizes .prizes-container,
        .ep-winners .winners-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .ep-prizes .prizes-grid,
        .ep-winners .winners-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .ep-prizes .prize-card,
        .ep-winners .winner-card {
          position: relative;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 16px;
          padding: 2.2rem 1.8rem;
          text-align: center;
          transition: all 0.35s ease;
          backdrop-filter: blur(10px);
        }
        .ep-prizes .prize-card:hover,
        .ep-winners .winner-card:hover {
          transform: translateY(-8px);
          border-color: rgba(232, 93, 36, 0.5);
          box-shadow: 0 0 35px rgba(232, 93, 36, 0.2);
        }
        .ep-prizes .prize-badge,
        .ep-winners .winner-place {
          display: inline-block;
          padding: 0.4rem 1rem;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          margin-bottom: 1.2rem;
        }
        .ep-prizes .prize-rank,
        .ep-winners .winner-team {
          font-size: 1.5rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 0.5rem;
        }
        .ep-prizes .prize-reward,
        .ep-winners .winner-project {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 0.8rem;
          background: linear-gradient(90deg, #FCB216, #E85D24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .ep-prizes .prize-perks,
        .ep-winners .winner-track {
          font-size: 0.92rem;
          color: #B0B0B0;
          line-height: 1.6;
        }
        @media (max-width: 992px) {
          .ep-prizes .prizes-grid,
          .ep-winners .winners-grid {
            grid-template-columns: 1fr;
          }
        }

        /* 6. JUDGES & MENTORS SECTION */
        .ep-judges .team-section {
          padding: 120px 0;
          background: linear-gradient(135deg, #0a0a0a, #121212);
        }
        .ep-judges .team-container {
          max-width: 1200px;
          margin: auto;
          padding: 0 2rem;
        }
        .ep-judges .judges-grid,
        .ep-judges .mentors-grid {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 2rem;
          margin-bottom: 80px;
        }
        .ep-judges .section-head {
          text-align: center;
          margin-bottom: 1.8rem;
          margin-top: 1.5rem;
        }
        .ep-judges .section-title {
          font-size: 1.6rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.8rem;
        }
        .ep-judges .section-divider {
          width: 60px;
          height: 3px;
          margin: 0 auto;
          background: linear-gradient(135deg, #e75829, #F2A03D);
          border-radius: 10px;
        }
        .ep-judges .team-card {
          width: 280px;
          min-height: 340px;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 16px;
          padding: 2rem 1rem;
          transition: all .4s ease;
          opacity: 0;
          transform: translateY(40px);
          position: relative;
          overflow: hidden;
        }
        .ep-judges .team-card.show-card {
          opacity: 1;
          transform: translateY(0);
        }
        .ep-judges .team-card:hover {
          transform: translateY(-10px);
          border-color: #f97316;
          box-shadow: 0 0 40px rgba(249,115,22,.4);
        }
        .ep-judges .team-card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,115,0,.15), transparent 40%);
          opacity: 0;
          transition: .4s;
        }
        .ep-judges .team-card:hover::before { opacity: 1; }
        .ep-judges .team-avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 3px solid rgba(231,88,41,0.6);
          overflow: hidden;
          margin-bottom: 1rem;
          position: relative;
        }
        .ep-judges .team-avatar-img { object-fit: cover; }
        .ep-judges .team-name {
          font-size: 1.1rem;
          font-weight: 600;
          color: white;
          text-align: center;
        }
        .ep-judges .team-role {
          font-size: .8rem;
          text-transform: uppercase;
          color: #e75829;
          margin: .4rem 0 .8rem;
          font-weight: 600;
        }
        .ep-judges .team-bio {
          font-size: .85rem;
          color: rgba(255,255,255,.6);
          text-align: center;
          line-height: 1.4;
        }
        .ep-judges .team-socials {
          margin-top: 1rem;
          position: relative;
          z-index: 2;
        }
        .ep-judges .social-link {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(231,88,41,0.15);
          border: 1px solid rgba(231,88,41,0.4);
          color: #e75829;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: .3s;
        }
        .ep-judges .social-link:hover {
          background: linear-gradient(135deg, #e75829, #F2A03D);
          color: white;
        }

        /* 7. TEAM SECTION */
        .ep-teams .team-section {
          padding: 5rem 0;
          background: linear-gradient(135deg, #0a0a0a, #121212);
        }
        .ep-teams .team-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .ep-teams .section-head {
          text-align: center;
          margin-bottom: 1.8rem;
          margin-top: 1.5rem;
        }
        .ep-teams .section-title {
          font-size: 1.6rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.8rem;
        }
        .ep-teams .section-divider {
          width: 60px;
          height: 3px;
          margin: 0 auto;
          background: linear-gradient(135deg, #e75829, #F2A03D);
          border-radius: 10px;
        }
        .ep-teams .faculty-grid {
          display: grid;
          grid-template-columns: repeat(3, 260px);
          justify-content: center;
          gap: 2rem;
        }
        .ep-teams .principle-grid {
          display: grid;
          grid-template-columns: 260px;
          justify-content: center;
        }
        .ep-teams .leads-grid {
          display: grid;
          grid-template-columns: repeat(2, 260px);
          justify-content: center;
          gap: 2rem;
        }
        .ep-teams .heads-grid {
          display: flex;
          justify-content: center;
          gap: 2rem;
          flex-wrap: wrap;
        }
        .ep-teams .team-card {
          width: 260px;
          min-height: 320px;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 16px;
          padding: 1.5rem 1rem;
          transition: all 0.3s ease;
        }
        .ep-teams .team-card:hover {
          transform: translateY(-6px);
          border-color: rgba(231,88,41,0.4);
          box-shadow: 0 0 40px rgba(231,88,41,0.25);
        }
        .ep-teams .team-avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 3px solid rgba(231,88,41,0.4);
          overflow: hidden;
          margin-bottom: 1rem;
        }
        .ep-teams .team-avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 30%;
        }
        .ep-teams .team-name {
          font-size: 1.2rem;
          font-weight: 600;
          color: #fff;
        }
        .ep-teams .team-role {
          font-size: 0.8rem;
          text-transform: uppercase;
          color: #e75829;
          margin: 0.4rem 0 0.8rem;
        }
        .ep-teams .team-bio {
          font-size: 0.85rem;
          color: rgba(255,255,255,0.6);
          text-align: center;
          flex-grow: 1;
        }
        .ep-teams .team-socials {
          display: flex;
          gap: 0.8rem;
          padding-top: 0.8rem;
          margin-top: 0.8rem;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .ep-teams .social-link {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(231,88,41,0.15);
          border: 1px solid rgba(231,88,41,0.4);
          color: #e75829;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .ep-teams .social-link:hover {
          background: linear-gradient(135deg, #e75829, #F2A03D);
          color: #fff;
        }
        @media (max-width: 1024px) {
          .ep-teams .heads-grid {
            grid-template-columns: repeat(auto-fit, minmax(260px, 260px));
            justify-content: center;
          }
        }
        @media (max-width: 768px) {
          .ep-teams .principle-grid,
          .ep-teams .faculty-grid,
          .ep-teams .leads-grid,
          .ep-teams .heads-grid {
            grid-template-columns: 260px;
            justify-content: center;
          }
        }

        /* 8A. SPONSORS SECTION */
        .ep-sponsors * { box-sizing: border-box; }
        .ep-sponsors .sponsor-main-section {
          background: #0F0F0F;
          position: relative;
          overflow: hidden;
          padding: 4rem 0;
          font-family: 'Poppins', sans-serif;
          min-height: 100vh;
        }
        .ep-sponsors .orb-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          filter: blur(130px);
          opacity: 0.12;
          pointer-events: none;
          transition: transform 0.1s ease-out;
        }
        .ep-sponsors .orb-1 { top: -150px; left: -150px; background: #E85D24; }
        .ep-sponsors .orb-2 { bottom: -150px; right: -150px; background: #63205F; }
        .ep-sponsors .sponsor-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 1.5rem;
          position: relative;
          z-index: 2;
        }
        .ep-sponsors .hero-section { text-align: center; margin-bottom: 4rem; }
        .ep-sponsors .gradient-text {
          background: linear-gradient(90deg, #FCB216 0%, #E85D24 35%, #D91B57 70%, #63205F 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
        }
        .ep-sponsors .cta-buttons {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .ep-sponsors .cta-btn {
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-weight: 700;
          text-decoration: none;
          transition: 0.3s;
          display: inline-block;
        }
        .ep-sponsors .cta-primary {
          background: linear-gradient(90deg, #FCB216, #E85D24, #D91B57);
          color: #fff;
          box-shadow: 0 4px 15px rgba(232, 93, 36, 0.3);
        }
        .ep-sponsors .cta-primary:hover { transform: translateY(-3px); }
        .ep-sponsors .cta-secondary {
          border: 2px solid #E85D24;
          color: #fff;
          background: rgba(255, 255, 255, 0.05);
        }
        .ep-sponsors .cta-secondary:hover { background: #E85D24; }
        .ep-sponsors .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin-bottom: 5rem;
          margin-top: 4rem;
        }
        .ep-sponsors .stat-card {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
        }
        .ep-sponsors .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: #E85D24;
          display: block;
        }
        .ep-sponsors .stat-label { font-size: 0.9rem; color: #B0B0B0; text-transform: uppercase; }
        .ep-sponsors .section-title {
          text-align: center;
          font-size: 2.4rem;
          font-weight: 800;
          margin: 5rem auto 3rem;
          color: #fff;
        }
        .ep-sponsors .benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 5rem;
        }
        .ep-sponsors .benefit-card {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 2rem;
          transition: 0.3s;
        }
        .ep-sponsors .benefit-card:hover {
          transform: translateY(-6px);
          background: rgba(255, 255, 255, 0.06);
        }
        .ep-sponsors .benefit-icon { font-size: 2.5rem; display: block; margin-bottom: 1rem; }
        .ep-sponsors .benefit-title { color: #fff; font-weight: 700; margin-bottom: 0.8rem; font-size: 1.2rem; }
        .ep-sponsors .benefit-desc { color: #B0B0B0; font-size: 0.95rem; line-height: 1.5; }
        .ep-sponsors .stat-icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 1rem;
          transform: scale(1.5);
        }
        .ep-sponsors .simple-header {
          text-align: center;
          font-size: 2rem;
          font-weight: 800;
          margin: 6rem 0 3rem;
          color: #fff;
          text-transform: capitalize;
          position: relative;
        }
        .ep-sponsors .simple-header::after {
          content: '';
          display: block;
          width: 60px;
          height: 4px;
          background: #E85D24;
          margin: 15px auto 0;
          border-radius: 2px;
        }
        .ep-sponsors .our-sponsors-grid {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 60px;
          width: 100%;
          padding: 0 1rem;
        }
        .ep-sponsors .our-sponsor-card {
          width: 300px;
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: transform 0.3s ease;
        }
        .ep-sponsors .our-sponsor-card:hover { transform: translateY(-5px); }
        .ep-sponsors .sponsor-role-label {
          font-size: 1rem;
          color: #E85D24;
          margin-bottom: 20px;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-align: center;
        }
        .ep-sponsors .sponsor-logo-wrapper {
          width: 100%;
          height: 180px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        .ep-sponsors .sponsor-logo-wrapper img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
          filter: drop-shadow(0 0 5px rgba(255,255,255,0.1));
          transition: all 0.3s ease;
        }
        .ep-sponsors .sponsor-logo-wrapper:hover img {
          filter: drop-shadow(0 0 15px rgba(232, 93, 36, 0.5));
          transform: scale(1.1);
        }
        .ep-sponsors .marquee-container {
          overflow: hidden;
          width: 100%;
          margin-top: 2rem;
          position: relative;
          padding: 30px 0;
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        .ep-sponsors .marquee-track {
          display: flex;
          gap: 60px;
          width: max-content;
          animation: ep-marquee-scroll 30s linear infinite;
          align-items: center;
        }
        .ep-sponsors .marquee-item {
          width: 250px;
          height: 140px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .ep-sponsors .marquee-item img {
          transition: all 0.3s ease;
          opacity: 1;
          filter: drop-shadow(0 0 2px rgba(255,255,255,0.1));
        }
        .ep-sponsors .marquee-item:hover img {
          transform: scale(1.15);
          filter: drop-shadow(0 0 10px rgba(255,255,255,0.3));
        }
        @keyframes ep-marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .ep-sponsors .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }
        @media (max-width: 1024px) {
          .ep-sponsors .benefits-grid { grid-template-columns: repeat(2, 1fr); }
          .ep-sponsors .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .ep-sponsors .section-title { font-size: 1.8rem; }
          .ep-sponsors .benefits-grid { grid-template-columns: 1fr; }
          .ep-sponsors .our-sponsor-card { width: 80%; }
          .ep-sponsors .sponsor-logo-wrapper { height: 140px; }
          .ep-sponsors .marquee-item { width: 180px; height: 100px; }
        }

        /* 8B. GALLERY SECTION */
        .ep-gallery .gallery-section {
          background: #0F0F0F;
          padding: 4rem 0;
          font-family: 'Poppins', sans-serif;
        }
        .ep-gallery .gallery-container {
          max-width: 1400px;
          margin: auto;
          padding: 0 2rem;
        }
        .ep-gallery .year-selector {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin: 2.5rem 0;
          flex-wrap: wrap;
        }
        .ep-gallery .year-btn {
          padding: 1rem 2rem;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 10px;
          color: #B0B0B0;
          font-weight: 700;
          cursor: pointer;
        }
        .ep-gallery .year-btn.active {
          background: linear-gradient(90deg, #FCB216, #E85D24, #D91B57, #63205F);
          color: #fff;
          border: none;
        }
        .ep-gallery .year-info {
          text-align: center;
          margin-bottom: 2.5rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 14px;
          backdrop-filter: blur(10px);
        }
        .ep-gallery .year-theme {
          font-size: 1.6rem;
          font-weight: 700;
          background: linear-gradient(90deg, #FCB216, #E85D24, #D91B57);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .ep-gallery .year-stats {
          display: flex;
          justify-content: center;
          gap: 2.5rem;
          margin-top: 1.2rem;
          flex-wrap: wrap;
        }
        .ep-gallery .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: #fff;
        }
        .ep-gallery .stat-label {
          font-size: 0.75rem;
          color: #B0B0B0;
          text-transform: uppercase;
        }
        .ep-gallery .day-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.2rem;
        }
        .ep-gallery .day-column {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }
        .ep-gallery .immersive-card {
          position: relative;
          aspect-ratio: 1;
          border-radius: 14px;
          overflow: hidden;
          transition: all 0.4s ease;
        }
        .ep-gallery .immersive-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.85));
          z-index: 1;
          transition: opacity 0.4s ease;
        }
        .ep-gallery .immersive-card:hover::before { opacity: 0; }
        .ep-gallery .immersive-card:hover {
          transform: scale(1.05) rotate(2deg);
          z-index: 10;
          box-shadow: 0 0 25px rgba(252, 178, 22, 0.4);
        }
        .ep-gallery .overlay {
          position: absolute;
          inset: 0;
          z-index: 2;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }
        .ep-gallery .overlay small {
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          margin-bottom: 0.4rem;
        }
        .ep-gallery .overlay h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: #fff;
        }
        .ep-gallery .overlay p {
          font-size: 0.8rem;
          color: rgba(255,255,255,0.9);
        }
        @media (max-width: 1024px) {
          .ep-gallery .day-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .ep-gallery .day-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* 1. OVERVIEW */}
      <div id="overview" className="ep-overview">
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
                      <span className="stat-number">₹100000+</span>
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

      {/* 2. THEMES */}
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

      {/* 3. SCHEDULE */}
      <section id="schedule" className="ep-schedule">
        <div className="schedule-section">
          <div className="schedule-content">
            <SectionHeader
              badge="3-Day Event"
              title="Event"
              gradientText="Schedule"
              subtitle="A 36-hour journey of innovation, collaboration, and creation"
            />

            <div className="day-selector">
              {[1, 2, 3].map((day) => (
                <button
                  key={day}
                  className={`day-button ${activeDay === day ? "active" : ""}`}
                  onClick={() => setActiveDay(day as DayKey)}
                >
                  Day {day}
                </button>
              ))}
            </div>

            <div className="timeline">
              {scheduleData[activeDay].map((item, index) => (
                <div key={index} className="timeline-item">
                  <div
                    className="timeline-node"
                    style={{ borderColor: getEventColor(item.type) }}
                  >
                    {item.icon}
                  </div>

                  <div className="timeline-card">
                    <div className="timeline-time">{item.time}</div>
                    <div className="timeline-title">{item.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRIZES */}
      <section id="prizes" className="ep-prizes">
        <div className="prizes-section">
          <div className="prizes-container">
            <SectionHeader
              badge="Rewards"
              title="Exciting"
              gradientText="Prizes"
              subtitle="Compete for a ₹100000+ prize pool, exclusive swags, and recognition"
            />

            <div className="prizes-grid">
              {prizeTiers.map((tier) => (
                <div key={tier.rank} className="prize-card" data-aos="fade-up">
                  <span
                    className="prize-badge"
                    style={{ color: tier.accent, borderColor: `${tier.accent}55` }}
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

      {/* 5. WINNERS */}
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
                    style={{ color: winner.accent, borderColor: `${winner.accent}55` }}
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

      {/* 6. JUDGES & MENTORS */}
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
              {judges.map((j) => (
                <JudgeMentorCard key={j.id} member={j} />
              ))}
            </div>

            <div className="section-head">
              <div className="section-title">Mentors</div>
              <div className="section-divider" />
            </div>

            <div className="mentors-grid">
              {mentors.map((m) => (
                <JudgeMentorCard key={m.id} member={m} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TEAM */}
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
                {principle.map((m, i) => (
                  <WorkforceCard key={i} member={m} />
                ))}
              </div>
            </div>

            <div className="team-level">
              <div className="section-head">
                <div className="section-title">Faculty Coordinators</div>
                <div className="section-divider" />
              </div>
              <div className="faculty-grid">
                {facultyCoordinator.map((m, i) => (
                  <WorkforceCard key={i} member={m} />
                ))}
              </div>
            </div>

            <div className="team-level">
              <div className="section-head">
                <div className="section-title">Leads</div>
                <div className="section-divider" />
              </div>
              <div className="leads-grid">
                {leads.map((m, i) => (
                  <WorkforceCard key={i} member={m} />
                ))}
              </div>
            </div>

            <div className="team-level">
              <div className="section-head">
                <div className="section-title">Heads</div>
                <div className="section-divider" />
              </div>
              <div className="heads-grid">
                {heads.map((m, i) => (
                  <WorkforceCard key={i} member={m} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. SPONSORS & GALLERY */}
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
                transform: `translate(${-cursorPos.x * 0.02}px, ${-cursorPos.y * 0.02}px)`,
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
                {sponsorStats.map((stat, index) => (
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
                {benefits.map((b) => (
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
                {ourSponsors.map((s) => (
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
                  {[...pastSponsors, ...pastSponsors].map((s, i) => (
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
                {(["1.0", "2.0", "3.0"] as YearKey[]).map((year) => (
                  <button
                    key={year}
                    className={`year-btn ${selectedYear === year ? "active" : ""}`}
                    onClick={() => setSelectedYear(year)}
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
                {galleryDays.map((day) => (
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
