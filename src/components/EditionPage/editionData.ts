export type YearKey = "1.0" | "2.0" | "3.0";
export type GalleryYearKey = "1.0" | "2.0" | "3.0" | "4.0";

/* ---------------- STATISTICS DATA (01 OVERVIEW AND STATS) ---------------- */
export interface StatsCategory {
  name: string;
  value: number;
}

export interface StatsAchievement {
  icon: string;
  label: string;
  value: string;
}

export interface StatsImpactItem {
  value: string;
  label: string;
}

export interface StatsOverview {
  participants: string;
  Registrations: string;
  hours: number;
  states: number;
}

export interface StatsYearData {
  title: string;
  overview: StatsOverview;
  categories: StatsCategory[];
  achievements: StatsAchievement[];
  impact: StatsImpactItem[];
}

export const statsData: Record<YearKey, StatsYearData> = {
  "1.0": {
    title: "HackOverflow 1.0",
    overview: { participants: "200+", Registrations: "1000+", hours: 36, states: 10 },
    categories: [
      { name: "Web Development", value: 35 },
      { name: "AI / ML", value: 25 },
      { name: "Blockchain", value: 15 },
      { name: "IoT", value: 15 },
      { name: "Other", value: 10 },
    ],
    achievements: [
      { icon: "🏆", label: "Winning Teams", value: "3 Teams" },
      { icon: "💡", label: "Ideas Pitched", value: "50+" },
      { icon: "🎯", label: "Completion Rate", value: "92%" },
      { icon: "⭐", label: "Satisfaction", value: "4.8 / 5" },
    ],
    impact: [
      { value: "18+", label: "Mentors" },
      { value: "45+", label: "Colleges" },
      { value: "24 hrs", label: "Avg Coding" },
      { value: "12+", label: "Deployments" },
    ],
  },
  "2.0": {
    title: "HackOverflow 2.0",
    overview: { participants: "200+", Registrations: "1000+", hours: 36, states: 12 },
    categories: [
      { name: "Web Development", value: 30 },
      { name: "AI / ML", value: 30 },
      { name: "Blockchain", value: 15 },
      { name: "IoT", value: 15 },
      { name: "Other", value: 10 },
    ],
    achievements: [
      { icon: "🏆", label: "Winning Teams", value: "3 Teams" },
      { icon: "", label: "Ideas Pitched", value: "50+" },
      { icon: "🎯", label: "Completion Rate", value: "95%" },
      { icon: "⭐", label: "Satisfaction", value: "4.9 / 5" },
    ],
    impact: [
      { value: "5+", label: "Mentors, Judges and Guest" },
      { value: "50+", label: "Colleges" },
      { value: "30 hrs", label: "Avg Coding" },
      { value: "18+", label: "Deployments" },
    ],
  },
  "3.0": {
    title: "HackOverflow 3.0",
    overview: { participants: "250+", Registrations: "1200+", hours: 36, states: 15 },
    categories: [
      { name: "Web Development", value: 28 },
      { name: "AI / ML", value: 35 },
      { name: "Blockchain", value: 12 },
      { name: "IoT", value: 15 },
      { name: "Other", value: 10 },
    ],
    achievements: [
      { icon: "🏆", label: "Winning Teams", value: "3 Teams" },
      { icon: "💡", label: "Ideas Pitched", value: "60+" },
      { icon: "🎯", label: "Completion Rate", value: "97%" },
      { icon: "⭐", label: "Satisfaction", value: "5.0 / 5" },
    ],
    impact: [
      { value: "7+", label: "Mentors, Judges and Guest" },
      { value: "55+", label: "Colleges" },
      { value: "36 hrs", label: "Avg Coding" },
      { value: "25+", label: "Deployments" },
    ],
  },
};

/* ---------------- SCHEDULE DATA ---------------- */
export type ScheduleEventType =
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

export interface ScheduleEvent {
  time: string;
  event: string;
  icon: string;
  type: ScheduleEventType;
}

export type DayKey = 1 | 2 | 3;

export const scheduleData: Record<DayKey, ScheduleEvent[]> = {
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

/* ---------------- PRIZES & WINNERS DATA ---------------- */
export interface PrizeTier {
  rank: string;
  badge: string;
  reward: string;
  perks: string;
  accent: string;
}

export const prizeTiers: PrizeTier[] = [
  {
    rank: "1st Place",
    badge: "🏆 Winner",
    reward: "₹35,000",
    perks: "Cash prize of ₹35,000 from the ₹2,00,000+ prize pool, trophy, certificates & swags.",
    accent: "#FCB216",
  },
  {
    rank: "2nd Place",
    badge: "🥈 1st Runner Up",
    reward: "₹25,000",
    perks: "Cash prize of ₹25,000, trophy, certificates & exclusive HackOverflow goodies.",
    accent: "#E85D24",
  },
  {
    rank: "3rd Place",
    badge: "🥉 2nd Runner Up",
    reward: "₹15,000",
    perks: "Cash prize of ₹15,000, trophy, certificates & sponsor swags for top innovators.",
    accent: "#D91B57",
  },
];

export interface WinnerEntry {
  place: string;
  team: string;
  college: string;
  members: string[];
  accent: string;
}

export const winnersList: WinnerEntry[] = [
  {
    place: "Winners",
    team: "Team Dreamers",
    college: "VIT, Pune",
    members: [
      "Yash Sandip Mahajan",
      "Laxmikant Kadam",
      "Devendra Jadhav",
      "Aaditya Mahajan",
    ],
    accent: "#FCB216",
  },
  {
    place: "First Runner Up",
    team: "Pixel Pirates",
    college: "Mumbai University",
    members: [
      "Sagar Mane",
      "Sarvesh Niteen Bhartu",
      "Ramnarayan Maurya",
    ],
    accent: "#E85D24",
  },
  {
    place: "Second Runner Up",
    team: "Team Areion",
    college: "Lokmanya Tilak College of Engineering, Navi Mumbai",
    members: [
      "Aaditya Dubey",
      "Pranay Nair",
      "Shrey Gadhave",
      "Dheeraj Yadav",
    ],
    accent: "#D91B57",
  },
  {
    place: "Consolation",
    team: "UNFAZED",
    college: "Pillai HOC College Of Engineering, Rasayani",
    members: [
      "Devashish Sharma",
      "Aryan Singh",
      "Pranay Pelepkar",
      "Yash Tambe",
    ],
    accent: "#F2A03D",
  },
];

/* ---------------- JUDGES & MENTORS DATA ---------------- */
export interface JudgeMentorMember {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
  socials?: {
    linkedin?: string;
  };
}

export const judgesData: JudgeMentorMember[] = [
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

export const mentorsData: JudgeMentorMember[] = [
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
export interface WorkforceMember {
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

export const principalData: WorkforceMember[] = [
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

export const facultyCoordinatorData: WorkforceMember[] = [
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

export const leadsData: WorkforceMember[] = [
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

export const headsData: WorkforceMember[] = [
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
export interface SponsorItem {
  id: number;
  name?: string;
  image: string;
  link: string;
  effect?: string;
  SubSponsorcategory?: string;
}

export const ourSponsorsData: SponsorItem[] = [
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

export const pastSponsorsData: SponsorItem[] = [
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

export const sponsorStatsData = [
  { number: "500+", label: "Participants", icon: "👥" },
  { number: "85+", label: "Projects", icon: "💡" },
  { number: "36", label: "Hours", icon: "⏱️" },
  { number: "35+", label: "Colleges", icon: "🎓" },
];

export const sponsorBenefitsData = [
  { id: 1, icon: "🎯", title: "Brand Visibility", desc: "Get your brand in front of 500+ innovators.", color: "#FCB216" },
  { id: 2, icon: "🤝", title: "Talent Pipeline", desc: "Connect with top engineering talent.", color: "#E85D24" },
  { id: 3, icon: "📢", title: "Marketing Reach", desc: "Wide exposure across campuses & socials.", color: "#D91B57" },
  { id: 4, icon: "🚀", title: "Innovation Access", desc: "Early access to breakthrough ideas.", color: "#63205F" },
  { id: 5, icon: "🌟", title: "Community Impact", desc: "Support the next generation of builders.", color: "#FCB216" },
  { id: 6, icon: "📊", title: "Thought Leadership", desc: "Position your brand as a tech leader.", color: "#E85D24" },
];

/* ---------------- GALLERY DATA ---------------- */
export type GalleryDay = 1 | 2 | 3;

export interface Memory {
  id: number;
  day: GalleryDay;
  title: string;
  desc: string;
  time: string;
  image: string;
  color: string;
  featured?: boolean;
}

export interface GalleryYearData {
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

export const galleryData: Record<GalleryYearKey, GalleryYearData> = {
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
  "4.0": {
    year: "2026",
    title: "HackOverflow 4.0",
    theme: "Urban to Global",
    stats: { participants: "250+", projects: "75+", hours: 36 },
    memories: [
      // Day 1 (20 chronological photos: Check-in -> Banner Reveal -> Auditorium -> Labs)
      { id: 101, day: 1, title: "Campus Arrival", desc: "Hackers arriving at the PHCET campus gate", time: "Day 1 - 10:30 AM", image: "/images/HO 4.0/Day 1/01.jpg", color: "#FCB216" },
      { id: 102, day: 1, title: "Team Check-In", desc: "First teams stepping onto campus", time: "Day 1 - 10:35 AM", image: "/images/HO 4.0/Day 1/02.jpg", color: "#E85D24" },
      { id: 103, day: 1, title: "Registration Desk Setup", desc: "Organizing crew preparing for check-in", time: "Day 1 - 10:50 AM", image: "/images/HO 4.0/Day 1/03.jpg", color: "#D91B57" },
      { id: 104, day: 1, title: "Welcome Kits Ready", desc: "Official HackOverflow 4.0 swag bags lined up", time: "Day 1 - 11:00 AM", image: "/images/HO 4.0/Day 1/04.jpg", color: "#FCB216" },
      { id: 105, day: 1, title: "Registration Queue", desc: "Participants completing check-in formalities", time: "Day 1 - 11:30 AM", image: "/images/HO 4.0/Day 1/05.jpg", color: "#E85D24" },
      { id: 106, day: 1, title: "Outstation Teams", desc: "Hackers arriving with luggage for the 36-hour sprint", time: "Day 1 - 11:35 AM", image: "/images/HO 4.0/Day 1/06.jpg", color: "#63205F" },
      { id: 107, day: 1, title: "Checked In & Ready", desc: "Participants receiving official welcome kits", time: "Day 1 - 11:40 AM", image: "/images/HO 4.0/Day 1/07.jpg", color: "#FCB216" },
      { id: 108, day: 1, title: "Squad Arrivals", desc: "Teams gearing up for three days of building", time: "Day 1 - 12:15 PM", image: "/images/HO 4.0/Day 1/08.jpg", color: "#E85D24" },
      { id: 109, day: 1, title: "Attendee Passes", desc: "Official HackOverflow 4.0 lanyards and badges", time: "Day 1 - 12:30 PM", image: "/images/HO 4.0/Day 1/09.jpg", color: "#D91B57" },
      { id: 110, day: 1, title: "Pre-Reveal Gathering", desc: "Hackers gathering on the turf before the banner reveal", time: "Day 1 - 1:00 PM", image: "/images/HO 4.0/Day 1/10.jpg", color: "#FCB216" },
      { id: 111, day: 1, title: "Faculty & Guests", desc: "Dignitaries seated for the grand banner reveal", time: "Day 1 - 1:10 PM", image: "/images/HO 4.0/Day 1/11.jpg", color: "#E85D24" },
      { id: 112, day: 1, title: "Capturing the Moment", desc: "Crowd cheering as the banner drops", time: "Day 1 - 1:15 PM", image: "/images/HO 4.0/Day 1/12.jpg", color: "#D91B57" },
      { id: 113, day: 1, title: "Banner Reveal", desc: "HackOverflow 4.0 officially unveiled", time: "Day 1 - 1:20 PM", image: "/images/HO 4.0/Day 1/13.jpg", color: "#FCB216", featured: true },
      { id: 114, day: 1, title: "Inaugural Lamp Lighting", desc: "Opening Ceremony begins in the Auditorium", time: "Day 1 - 2:00 PM", image: "/images/HO 4.0/Day 1/14.jpg", color: "#E85D24" },
      { id: 115, day: 1, title: "Cultural Welcome", desc: "Traditional dance performance at Opening Ceremony", time: "Day 1 - 2:15 PM", image: "/images/HO 4.0/Day 1/15.jpg", color: "#D91B57" },
      { id: 116, day: 1, title: "Auditorium Crowd", desc: "Participants seated for orientation & keynote", time: "Day 1 - 2:30 PM", image: "/images/HO 4.0/Day 1/16.jpg", color: "#63205F" },
      { id: 117, day: 1, title: "Guest Felicitation", desc: "Honoring industry partners and guests on stage", time: "Day 1 - 3:00 PM", image: "/images/HO 4.0/Day 1/17.jpg", color: "#FCB216" },
      { id: 118, day: 1, title: "Keynote Address", desc: "Judge Prasad Sawant inspiring the participants", time: "Day 1 - 3:30 PM", image: "/images/HO 4.0/Day 1/18.jpg", color: "#E85D24" },
      { id: 119, day: 1, title: "Into the Labs", desc: "Teams settled at workstations as coding begins", time: "Day 1 - 5:00 PM", image: "/images/HO 4.0/Day 1/19.jpg", color: "#D91B57", featured: true },
      { id: 120, day: 1, title: "Hardware & Code Setup", desc: "First evening of building prototypes in the labs", time: "Day 1 - 6:00 PM", image: "/images/HO 4.0/Day 1/20.jpg", color: "#63205F" },

      // Day 2 (20 chronological photos: Morning Coding -> Judging & Mentoring -> Jamming Night -> Group Photo)
      { id: 201, day: 2, title: "Morning Sprint", desc: "Teams collaborating on Day 2 architecture", time: "Day 2 - Morning", image: "/images/HO 4.0/Day 2/01.jpg", color: "#FCB216" },
      { id: 202, day: 2, title: "Lab Mentoring", desc: "Hands-on guidance during the coding sprint", time: "Day 2 - Morning", image: "/images/HO 4.0/Day 2/02.jpg", color: "#E85D24", featured: true },
      { id: 203, day: 2, title: "Building Prototypes", desc: "Ideas turning into working code", time: "Day 2 - Midday", image: "/images/HO 4.0/Day 2/03.jpg", color: "#D91B57" },
      { id: 204, day: 2, title: "Hardware Hacking", desc: "Soldering circuits and wiring IoT sensors", time: "Day 2 - Midday", image: "/images/HO 4.0/Day 2/04.jpg", color: "#FCB216" },
      { id: 205, day: 2, title: "Workstation Progress", desc: "Agroseva project taking shape in the lab", time: "Day 2 - Afternoon", image: "/images/HO 4.0/Day 2/05.jpg", color: "#E85D24" },
      { id: 206, day: 2, title: "Judging Round 1", desc: "Evaluators reviewing early prototypes", time: "Day 2 - Afternoon", image: "/images/HO 4.0/Day 2/06.jpg", color: "#D91B57" },
      { id: 207, day: 2, title: "Team 49 Review", desc: "Deep-dive technical feedback in the lab", time: "Day 2 - Afternoon", image: "/images/HO 4.0/Day 2/07.jpg", color: "#63205F" },
      { id: 208, day: 2, title: "Faculty Walkthrough", desc: "Principal and faculty touring the hackathon labs", time: "Day 2 - Afternoon", image: "/images/HO 4.0/Day 2/08.jpg", color: "#FCB216" },
      { id: 209, day: 2, title: "Connecting with Hackers", desc: "Faculty interacting with building teams", time: "Day 2 - Afternoon", image: "/images/HO 4.0/Day 2/09.jpg", color: "#E85D24" },
      { id: 210, day: 2, title: "High Spirits", desc: "Teams keeping the energy high mid-hackathon", time: "Day 2 - Afternoon", image: "/images/HO 4.0/Day 2/10.jpg", color: "#D91B57" },
      { id: 211, day: 2, title: "Hardware Demo", desc: "Showcasing live robotics & hardware builds", time: "Day 2 - Afternoon", image: "/images/HO 4.0/Day 2/11.jpg", color: "#FCB216" },
      { id: 212, day: 2, title: "Faculty & Organizers", desc: "The team behind HackOverflow 4.0", time: "Day 2 - Evening", image: "/images/HO 4.0/Day 2/12.jpg", color: "#E85D24" },
      { id: 213, day: 2, title: "Mentor Panel", desc: "Judges and mentors exchanging insights", time: "Day 2 - Evening", image: "/images/HO 4.0/Day 2/13.jpg", color: "#D91B57" },
      { id: 214, day: 2, title: "Mentoring Feedback", desc: "Refining product pitches with mentors", time: "Day 2 - Evening", image: "/images/HO 4.0/Day 2/14.jpg", color: "#63205F" },
      { id: 215, day: 2, title: "Evening Strategy", desc: "Teams planning the final overnight push", time: "Day 2 - Evening", image: "/images/HO 4.0/Day 2/15.jpg", color: "#FCB216" },
      { id: 216, day: 2, title: "Jamming Session", desc: "Unwinding with acoustic music at the 4.0 tent", time: "Day 2 - Night", image: "/images/HO 4.0/Day 2/16.jpg", color: "#E85D24", featured: true },
      { id: 217, day: 2, title: "Night Under Lights", desc: "Open-air performances lighting up the campus", time: "Day 2 - Night", image: "/images/HO 4.0/Day 2/17.jpg", color: "#D91B57" },
      { id: 218, day: 2, title: "Spotlight Stage", desc: "Midnight music and community energy", time: "Day 2 - Night", image: "/images/HO 4.0/Day 2/18.jpg", color: "#FCB216" },
      { id: 219, day: 2, title: "Late-Night Vibes", desc: "Conversations and camaraderie after midnight", time: "Day 2 - Late Night", image: "/images/HO 4.0/Day 2/19.jpg", color: "#63205F" },
      { id: 220, day: 2, title: "HackOverflow Family", desc: "Group celebration at the HackOverflow 4.0 tent", time: "Day 2 - Late Night", image: "/images/HO 4.0/Day 2/20.jpg", color: "#E85D24" },

      // Day 3 (20 chronological photos: Final Judging -> Stage Presentations -> Closing Ceremony -> Winners)
      { id: 301, day: 3, title: "Final Round Judging", desc: "Judges evaluating completed projects in the labs", time: "Day 3 - Morning", image: "/images/HO 4.0/Day 3/01.jpg", color: "#FCB216" },
      { id: 302, day: 3, title: "Lab Prototype Pitch", desc: "Teams demonstrating final builds to evaluators", time: "Day 3 - Morning", image: "/images/HO 4.0/Day 3/02.jpg", color: "#E85D24" },
      { id: 303, day: 3, title: "Finalist Feedback", desc: "Mentors and judges wrapping up round three", time: "Day 3 - Morning", image: "/images/HO 4.0/Day 3/03.jpg", color: "#D91B57" },
      { id: 304, day: 3, title: "Jury Evaluation", desc: "Judge Nikita Gandhi reviewing finalist solutions", time: "Day 3 - Morning", image: "/images/HO 4.0/Day 3/04.jpg", color: "#FCB216" },
      { id: 305, day: 3, title: "Grand Finale Pitches", desc: "Top teams presenting on the Auditorium stage", time: "Day 3 - Afternoon", image: "/images/HO 4.0/Day 3/05.jpg", color: "#E85D24", featured: true },
      { id: 306, day: 3, title: "Stage Presentation", desc: "Finalists pitching solutions to the jury", time: "Day 3 - Afternoon", image: "/images/HO 4.0/Day 3/06.jpg", color: "#D91B57" },
      { id: 307, day: 3, title: "Live Hardware Demo", desc: "Wearable smart-tech prototype live on stage", time: "Day 3 - Afternoon", image: "/images/HO 4.0/Day 3/07.jpg", color: "#FCB216" },
      { id: 308, day: 3, title: "Jury Panel", desc: "Judges scoring innovation, impact, and execution", time: "Day 3 - Afternoon", image: "/images/HO 4.0/Day 3/08.jpg", color: "#E85D24" },
      { id: 309, day: 3, title: "Leadership Watching", desc: "Principal and faculty witnessing the finale pitches", time: "Day 3 - Afternoon", image: "/images/HO 4.0/Day 3/09.jpg", color: "#63205F" },
      { id: 310, day: 3, title: "Finale Audience", desc: "Participants cheering on the top finalists", time: "Day 3 - Afternoon", image: "/images/HO 4.0/Day 3/10.jpg", color: "#FCB216" },
      { id: 311, day: 3, title: "Judge Keynote", desc: "Nikita Gandhi sharing closing remarks", time: "Day 3 - Closing", image: "/images/HO 4.0/Day 3/11.jpg", color: "#E85D24" },
      { id: 312, day: 3, title: "Closing Address", desc: "Prasad Sawant commending the winning builds", time: "Day 3 - Closing", image: "/images/HO 4.0/Day 3/12.jpg", color: "#D91B57" },
      { id: 313, day: 3, title: "Valedictory Speech", desc: "Principal Dr. Jagdish Bakal addressing the hall", time: "Day 3 - Closing", image: "/images/HO 4.0/Day 3/13.jpg", color: "#FCB216" },
      { id: 314, day: 3, title: "Honoring the Jury", desc: "Felicitating our esteemed judges on stage", time: "Day 3 - Closing", image: "/images/HO 4.0/Day 3/14.jpg", color: "#E85D24" },
      { id: 315, day: 3, title: "Consolation Prize", desc: "Recognizing standout innovation on stage", time: "Day 3 - Awards", image: "/images/HO 4.0/Day 3/15.jpg", color: "#D91B57" },
      { id: 316, day: 3, title: "2nd Runner-Up", desc: "Winners receiving their prize cheque on stage", time: "Day 3 - Awards", image: "/images/HO 4.0/Day 3/16.jpg", color: "#FCB216" },
      { id: 317, day: 3, title: "1st Runner-Up", desc: "Team Pixel celebrating their runner-up finish", time: "Day 3 - Awards", image: "/images/HO 4.0/Day 3/17.jpg", color: "#E85D24" },
      { id: 318, day: 3, title: "Grand Champions", desc: "Team Dreamers lifting the HackOverflow 4.0 trophy", time: "Day 3 - Awards", image: "/images/HO 4.0/Day 3/18.jpg", color: "#FCB216", featured: true },
      { id: 319, day: 3, title: "Winner Celebration", desc: "Champions celebrating with their ₹35,000 cheque", time: "Day 3 - Finale", image: "/images/HO 4.0/Day 3/19.jpg", color: "#D91B57" },
      { id: 320, day: 3, title: "HackOverflow 4.0 Winners", desc: "All winning teams together on the grand stage", time: "Day 3 - Finale", image: "/images/HO 4.0/Day 3/20.jpg", color: "#E85D24" },
    ],
  },
};
