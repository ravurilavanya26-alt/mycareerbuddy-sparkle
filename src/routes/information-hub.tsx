import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, type ComponentType } from "react";
import {
  Atom,
  Microscope,
  HeartPulse,
  Calculator,
  Briefcase,
  Landmark,
  Palette,
  Brain,
  Languages,
  Music,
  Wrench,
  Hammer,
  Cpu,
  Stethoscope,
  Sprout,
  Scissors,
  GraduationCap,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Users,
  Target,
  Sparkles,
  Compass,
  Award,
  Rocket,
  Lightbulb,
  Scale,
  Plane,
  Pencil,
  ChefHat,
  ShieldCheck,
  Code2,
  School,
  Globe,
} from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/information-hub")({
  head: () => ({
    meta: [
      { title: "Information Hub — MyCareerBuddy" },
      {
        name: "description",
        content:
          "Explore career options after 10th and after 12th — streams, sub-branches and detailed guidance for every path.",
      },
      { property: "og:title", content: "Information Hub — MyCareerBuddy" },
      {
        property: "og:description",
        content: "Interactive career guidance for students after 10th and 12th class.",
      },
    ],
  }),
  component: InformationHub,
});

// ---------------- Types & Data ----------------

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;

type Detail = {
  about: string;
  subjects?: string[];
  whoShould: string[];
  exams?: string[];
  courses: string[];
  careers: string[];
  scope: string;
  skills: string[];
  eligibility?: string;
  duration?: string;
  admission?: string;
};

type Branch = {
  id: string;
  name: string;
  tagline: string;
  icon: Icon;
  tone: "warm" | "cool" | "sun";
  detail: Detail;
};

type Option = {
  id: string;
  name: string;
  tagline: string;
  icon: Icon;
  tone: "warm" | "cool" | "sun";
  branches?: Branch[];
  detail?: Detail;
};

type Level = "10" | "12";

const TONE: Record<"warm" | "cool" | "sun", string> = {
  warm: "bg-warm",
  cool: "bg-cool",
  sun: "bg-sun",
};

const OPTIONS_AFTER_10: Option[] = [
  {
    id: "science",
    name: "Science Stream",
    tagline: "Discover, experiment and innovate.",
    icon: Atom,
    tone: "warm",
    branches: [
      {
        id: "mpc",
        name: "MPC",
        tagline: "Mathematics • Physics • Chemistry",
        icon: Calculator,
        tone: "warm",
        detail: {
          about:
            "MPC is the gateway to engineering, technology, architecture and pure sciences. It builds strong analytical thinking and problem-solving skills.",
          subjects: ["Mathematics", "Physics", "Chemistry", "English", "Second Language"],
          whoShould: [
            "Students who love logical reasoning and numbers",
            "Aspirants of engineering, architecture or defence",
            "Curious minds drawn to how things work",
          ],
          exams: ["JEE Main", "JEE Advanced", "BITSAT", "EAMCET", "NDA", "NATA"],
          courses: [
            "B.E / B.Tech (all branches)",
            "B.Arch",
            "B.Sc (Maths, Physics, Statistics)",
            "Integrated M.Sc / Dual Degrees at IITs & IISc",
            "Indian Defence Academies",
          ],
          careers: [
            "Engineer (Software, Mechanical, Civil, Electrical)",
            "Architect & Urban Planner",
            "Data Scientist & Analyst",
            "Research Scientist",
            "Defence Officer",
          ],
          scope:
            "MPC opens doors to high-growth fields like AI, robotics, space tech, renewable energy and emerging engineering disciplines worldwide.",
          skills: [
            "Logical thinking",
            "Mathematical reasoning",
            "Problem solving",
            "Curiosity",
            "Patience & focus",
          ],
        },
      },
      {
        id: "bipc",
        name: "BiPC",
        tagline: "Biology • Physics • Chemistry",
        icon: HeartPulse,
        tone: "cool",
        detail: {
          about:
            "BiPC is the foundation for medicine, life sciences and healthcare. It nurtures empathy alongside scientific rigour.",
          subjects: ["Biology (Botany & Zoology)", "Physics", "Chemistry", "English", "Second Language"],
          whoShould: [
            "Students passionate about healthcare and human well-being",
            "Aspirants of MBBS, BDS, AYUSH or research",
            "Nature lovers drawn to living systems",
          ],
          exams: ["NEET-UG", "AIIMS", "ICAR AIEEA", "EAMCET (Agri / Med)"],
          courses: [
            "MBBS, BDS, BAMS, BHMS, BUMS",
            "B.Pharm, B.Sc Nursing",
            "B.V.Sc, B.Sc Agriculture / Horticulture",
            "B.Sc (Biotech, Microbiology, Biochemistry)",
          ],
          careers: [
            "Doctor & Surgeon",
            "Dentist, Pharmacist, Nutritionist",
            "Biotechnologist & Geneticist",
            "Research Scientist",
            "Veterinarian",
          ],
          scope:
            "Healthcare and biotech are among the fastest-growing global sectors — from genomics and pharma to public health and wellness.",
          skills: [
            "Empathy & care",
            "Observation",
            "Memory & recall",
            "Analytical thinking",
            "Communication",
          ],
        },
      },
      {
        id: "pcmb",
        name: "PCMB",
        tagline: "Physics • Chemistry • Maths • Biology",
        icon: Microscope,
        tone: "sun",
        detail: {
          about:
            "PCMB keeps every door open — engineering and medical both — perfect for students still exploring their true calling.",
          subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "English"],
          whoShould: [
            "Versatile students who excel in both maths and biology",
            "Future-ready learners who want maximum options",
            "Aspirants of interdisciplinary fields like biotech & bioinformatics",
          ],
          exams: ["JEE Main", "NEET-UG", "BITSAT", "ICAR AIEEA"],
          courses: [
            "B.E / B.Tech (Biotech, Biomedical, Chemical)",
            "MBBS, BDS, B.Pharm",
            "B.Sc (Biotech, Bioinformatics, Forensic Science)",
            "Integrated M.Sc Life Sciences",
          ],
          careers: [
            "Biomedical Engineer",
            "Bioinformatics Specialist",
            "Forensic Scientist",
            "Doctor or Engineer",
            "Research Scholar",
          ],
          scope:
            "PCMB graduates thrive in cutting-edge fields where biology meets technology — gene therapy, medical AI, sustainable agriculture and more.",
          skills: [
            "Multidisciplinary thinking",
            "Strong work ethic",
            "Analytical depth",
            "Curiosity",
            "Adaptability",
          ],
        },
      },
    ],
  },
  {
    id: "commerce",
    name: "Commerce Stream",
    tagline: "Business, trade and the world of money.",
    icon: Briefcase,
    tone: "cool",
    branches: [
      {
        id: "cec",
        name: "CEC",
        tagline: "Civics • Economics • Commerce",
        icon: Landmark,
        tone: "warm",
        detail: {
          about:
            "CEC blends commerce with civics and law — ideal for future lawyers, civil servants and policy thinkers.",
          subjects: ["Civics", "Economics", "Commerce", "English", "Second Language"],
          whoShould: [
            "Students who love current affairs and law",
            "Future civil servants and policymakers",
            "Aspirants of CA, CS and business careers",
          ],
          exams: ["CLAT", "CUET", "IPMAT", "CA Foundation", "UPSC (later)"],
          courses: [
            "B.Com (General / Honours)",
            "BBA, BBM",
            "BA LLB (Integrated Law)",
            "BA Economics / Public Policy",
            "CA, CS, CMA",
          ],
          careers: [
            "Chartered Accountant",
            "Company Secretary",
            "Lawyer & Legal Advisor",
            "Civil Servant",
            "Banking & Finance Professional",
          ],
          scope:
            "CEC graduates power businesses, law firms and government — a stable, high-demand path in any economy.",
          skills: [
            "Critical thinking",
            "Communication",
            "Numerical ability",
            "Awareness of current affairs",
            "Ethics",
          ],
        },
      },
      {
        id: "mec",
        name: "MEC",
        tagline: "Maths • Economics • Commerce",
        icon: Calculator,
        tone: "cool",
        detail: {
          about:
            "MEC is the analytical face of commerce — perfect for those who love numbers, data and the logic of markets.",
          subjects: ["Mathematics", "Economics", "Commerce", "English", "Second Language"],
          whoShould: [
            "Students strong in maths who love business",
            "Aspirants of CA, finance, analytics and economics",
            "Future entrepreneurs and investors",
          ],
          exams: ["CA Foundation", "CUET", "IPMAT", "CMA Foundation"],
          courses: [
            "B.Com (Computers, Honours, Analytics)",
            "BBA / BMS",
            "BA / B.Sc Economics",
            "Integrated MBA (IPM)",
            "CA, CMA, CFA",
          ],
          careers: [
            "Investment Banker",
            "Financial Analyst",
            "Economist",
            "Chartered Accountant",
            "Business Consultant",
          ],
          scope:
            "Finance, analytics and economics are booming — from fintech and data analytics to global consulting.",
          skills: [
            "Quantitative reasoning",
            "Analytical thinking",
            "Decision making",
            "Attention to detail",
            "Tech comfort",
          ],
        },
      },
      {
        id: "pro-commerce",
        name: "Professional Commerce",
        tagline: "CA • CS • CMA focused track",
        icon: Award,
        tone: "sun",
        detail: {
          about:
            "A focused, career-aligned commerce path that starts professional certifications early alongside Intermediate.",
          subjects: ["Accountancy", "Business Studies", "Economics", "Taxation Basics", "English"],
          whoShould: [
            "Students certain about CA / CS / CMA from class 10",
            "Disciplined learners ready for long-term study",
            "Aspirants of corporate finance and audit",
          ],
          exams: ["CA Foundation", "CS Executive Entrance (CSEET)", "CMA Foundation"],
          courses: [
            "CA (Foundation → Inter → Final)",
            "CS (CSEET → Executive → Professional)",
            "CMA (Foundation → Inter → Final)",
            "B.Com alongside",
          ],
          careers: [
            "Chartered Accountant",
            "Company Secretary",
            "Cost Accountant",
            "Tax Consultant",
            "Audit & Compliance Officer",
          ],
          scope:
            "Professional commerce qualifications are globally respected and unlock leadership roles in finance, audit and corporate governance.",
          skills: [
            "Discipline",
            "Numerical accuracy",
            "Ethics & integrity",
            "Analytical mindset",
            "Persistence",
          ],
        },
      },
    ],
  },
  {
    id: "arts",
    name: "Arts / Humanities Stream",
    tagline: "Express, understand and shape society.",
    icon: Palette,
    tone: "sun",
    branches: [
      {
        id: "hec",
        name: "HEC",
        tagline: "History • Economics • Civics",
        icon: BookOpen,
        tone: "warm",
        detail: {
          about:
            "HEC is the classic foundation for civil services, law, journalism and social sciences.",
          subjects: ["History", "Economics", "Civics", "English", "Second Language"],
          whoShould: [
            "Students drawn to current affairs and governance",
            "Aspirants of UPSC, law and journalism",
            "Thinkers who enjoy reading and writing",
          ],
          exams: ["CLAT", "CUET", "UPSC (later)", "State PSC"],
          courses: [
            "BA (History, Economics, Political Science)",
            "BA LLB",
            "BA Journalism / Mass Comm",
            "BA Public Administration",
          ],
          careers: [
            "Civil Servant (IAS / IPS / IFS)",
            "Lawyer",
            "Journalist & Editor",
            "Policy Analyst",
            "Researcher / Academic",
          ],
          scope:
            "Humanities graduates lead in policy, law, media and social impact — fields where ideas shape the world.",
          skills: ["Critical reading", "Strong writing", "Empathy", "Public speaking", "Research"],
        },
      },
      {
        id: "psychology",
        name: "Psychology Stream",
        tagline: "Mind, behaviour and well-being",
        icon: Brain,
        tone: "cool",
        detail: {
          about:
            "An Arts combination with Psychology — exploring the human mind, emotions and behaviour.",
          subjects: ["Psychology", "Sociology", "English", "Optional (History / Economics)", "Second Language"],
          whoShould: [
            "Empathetic students fascinated by human behaviour",
            "Aspirants of counselling, therapy and HR",
            "Good listeners and observers",
          ],
          exams: ["CUET", "University Entrance for MA Psychology"],
          courses: [
            "BA / B.Sc Psychology",
            "BA Applied Psychology",
            "B.Sc Clinical Psychology",
            "Diplomas in Counselling",
          ],
          careers: [
            "Clinical Psychologist",
            "Counsellor & Therapist",
            "School Psychologist",
            "HR Specialist",
            "UX Researcher",
          ],
          scope:
            "Mental health and human-centred design are rapidly growing fields — psychology graduates are in demand worldwide.",
          skills: ["Empathy", "Active listening", "Observation", "Patience", "Communication"],
        },
      },
      {
        id: "languages",
        name: "Languages & Literature",
        tagline: "The power of words",
        icon: Languages,
        tone: "sun",
        detail: {
          about:
            "A literature-focused humanities path — perfect for writers, translators, teachers and creators of culture.",
          subjects: [
            "English Literature",
            "Sanskrit / Hindi / Telugu / Foreign Language",
            "History",
            "Optional Humanities",
            "English",
          ],
          whoShould: [
            "Lovers of books, stories and languages",
            "Aspiring authors, journalists and translators",
            "Future teachers and content creators",
          ],
          courses: [
            "BA English / Comparative Literature",
            "BA Foreign Languages (French, German, Japanese)",
            "BA Linguistics",
            "Translation & Interpretation Diplomas",
          ],
          careers: [
            "Author & Content Writer",
            "Translator & Interpreter",
            "Editor & Publisher",
            "Language Teacher / Professor",
            "Scriptwriter",
          ],
          scope:
            "In a content-driven, global economy, multilingual communicators are valued across publishing, media, diplomacy and tech.",
          skills: [
            "Creative writing",
            "Reading comprehension",
            "Multilingual ability",
            "Storytelling",
            "Cultural awareness",
          ],
        },
      },
      {
        id: "fine-arts",
        name: "Fine Arts & Performing Arts",
        tagline: "Music, dance, theatre, visual arts",
        icon: Music,
        tone: "warm",
        detail: {
          about:
            "A creative path for students whose talents shine through painting, music, dance, theatre or design.",
          subjects: [
            "Fine Arts / Music / Dance",
            "History of Art",
            "English",
            "Optional Humanities",
            "Second Language",
          ],
          whoShould: [
            "Naturally creative and expressive students",
            "Performers, artists and designers in the making",
            "Storytellers who think visually",
          ],
          exams: ["NID DAT", "NIFT Entrance", "NSD / FTII (later)"],
          courses: [
            "BFA (Painting, Sculpture, Applied Arts)",
            "Bachelor of Performing Arts",
            "B.Des (Design)",
            "BA Music / Dance / Theatre",
          ],
          careers: [
            "Artist & Illustrator",
            "Designer (Graphic, Product, UX)",
            "Musician & Performer",
            "Film & Theatre Professional",
            "Art Director",
          ],
          scope:
            "The creator economy, animation, gaming and design industries are booming — talent and originality lead the way.",
          skills: [
            "Creativity",
            "Discipline & practice",
            "Visual / musical sense",
            "Storytelling",
            "Collaboration",
          ],
        },
      },
    ],
  },
  {
    id: "polytechnic",
    name: "Polytechnic (Diploma)",
    tagline: "Hands-on engineering after 10th",
    icon: Wrench,
    tone: "warm",
    detail: {
      about:
        "A 3-year diploma in engineering streams — practical, industry-ready and a fast route to jobs or lateral entry into B.Tech.",
      eligibility: "Passed 10th with Maths & Science",
      duration: "3 years (full-time)",
      admission: "State POLYCET / Diploma entrance exams",
      whoShould: [
        "Students who prefer practical learning",
        "Those seeking early employability",
        "Aspirants of B.Tech via lateral entry",
      ],
      exams: ["POLYCET", "JEECUP", "State Polytechnic Entrance"],
      courses: [
        "Diploma in Mechanical / Civil / Electrical Engineering",
        "Diploma in Computer Science / IT",
        "Diploma in Electronics & Communication",
        "Diploma in Automobile / Mining / Chemical",
      ],
      careers: [
        "Junior Engineer (Govt & Private)",
        "Technician & Supervisor",
        "CAD / Design Assistant",
        "Site Engineer",
        "Self-employment / Startup",
      ],
      scope:
        "Polytechnic graduates can join industry directly, pursue B.Tech via lateral entry, or take state government technical recruitments.",
      skills: ["Hands-on aptitude", "Technical drawing", "Problem solving", "Safety awareness", "Teamwork"],
    },
  },
  {
    id: "iti",
    name: "ITI (Industrial Training Institute)",
    tagline: "Skill-based trade certifications",
    icon: Hammer,
    tone: "cool",
    detail: {
      about:
        "ITI offers focused trade training in technical and non-technical skills — quickly preparing students for jobs in industry.",
      eligibility: "Passed 8th / 10th depending on trade",
      duration: "6 months to 2 years",
      admission: "State ITI admission (merit based on 10th marks)",
      whoShould: [
        "Students seeking quick employability",
        "Hands-on learners",
        "Those wanting government / PSU technical jobs",
      ],
      courses: [
        "Electrician, Fitter, Welder, Turner",
        "Mechanic (Diesel / Motor Vehicle)",
        "COPA (Computer Operator)",
        "Plumber, Carpenter, Refrigeration",
      ],
      careers: [
        "Skilled Technician (PSU / Private)",
        "Railways, Defence, Power Sector roles",
        "Apprenticeships in major industries",
        "Self-employment & contracting",
        "Overseas skilled-worker opportunities",
      ],
      scope:
        "ITI-certified workers are in high demand in manufacturing, energy, transport and infrastructure — both in India and abroad.",
      skills: ["Trade-specific skill", "Discipline", "Safety practices", "Tool handling", "Reliability"],
    },
  },
  {
    id: "iiit",
    name: "IIIT / RGUKT (10th Based)",
    tagline: "6-year integrated B.Tech for top 10th rankers",
    icon: Cpu,
    tone: "sun",
    detail: {
      about:
        "RGUKT IIITs (Basara, Nuzvid, RK Valley, Ongole) offer a 6-year integrated programme — 2 years PUC + 4 years B.Tech — for meritorious rural students.",
      eligibility: "Passed 10th with high GPA (state quota based)",
      duration: "6 years (2 PUC + 4 B.Tech)",
      admission: "Merit based on 10th GPA via RGUKT counselling",
      whoShould: [
        "High-scoring 10th students from rural backgrounds",
        "Focused learners wanting an early B.Tech path",
        "Students who can commit to a residential programme",
      ],
      courses: [
        "Integrated B.Tech (CSE, ECE, EEE, Mech, Civil, Chemical, MME)",
        "Foundational PUC (PCM) in years 1 & 2",
      ],
      careers: [
        "Software Engineer at top product companies",
        "Core Engineer (PSU / private)",
        "Higher studies at IITs, IISc and abroad",
        "Research & Innovation",
        "Entrepreneur",
      ],
      scope:
        "RGUKT / IIIT graduates have excellent placement records and pathways into MS, M.Tech and research careers.",
      skills: ["Self-study", "Discipline", "Coding & maths", "Resilience", "Curiosity"],
    },
  },
  {
    id: "paramedical",
    name: "Paramedical Courses",
    tagline: "Healthcare careers without MBBS",
    icon: Stethoscope,
    tone: "warm",
    detail: {
      about:
        "Paramedical diplomas and certificates train skilled allied-health professionals who are essential to every hospital and clinic.",
      eligibility: "Passed 10th (some advanced courses need 12th)",
      duration: "1 to 3 years (diploma) | 3–4 years (degree after 12th)",
      admission: "Institute-level entrance or merit based",
      whoShould: [
        "Students who want to serve in healthcare quickly",
        "Empathetic, detail-oriented learners",
        "Those seeking stable hospital-based jobs",
      ],
      courses: [
        "Diploma in Medical Lab Technology (DMLT)",
        "Diploma in Radiology / X-Ray Technician",
        "Diploma in Operation Theatre Technology",
        "Diploma in Nursing Care Assistant",
        "Diploma in Dialysis / ECG Technician",
      ],
      careers: [
        "Lab Technician",
        "Radiology / Imaging Technician",
        "OT & Anaesthesia Technician",
        "Dialysis Technician",
        "Healthcare Assistant",
      ],
      scope:
        "Allied healthcare is one of the fastest-growing job sectors globally — with rising demand in hospitals, diagnostics and home care.",
      skills: ["Empathy", "Precision", "Hygiene & safety", "Calm under pressure", "Teamwork"],
    },
  },
  {
    id: "agriculture",
    name: "Agriculture Courses",
    tagline: "Cultivating the future of food & farming",
    icon: Sprout,
    tone: "cool",
    detail: {
      about:
        "Agriculture diplomas after 10th open careers in modern farming, horticulture, dairy and agri-business — vital for India's growth.",
      eligibility: "Passed 10th with Science",
      duration: "2 to 3 years (diploma)",
      admission: "State agriculture university entrance / merit",
      whoShould: [
        "Students from farming backgrounds or rural areas",
        "Nature-loving, hands-on learners",
        "Future agri-entrepreneurs",
      ],
      courses: [
        "Diploma in Agriculture",
        "Diploma in Horticulture",
        "Diploma in Dairy Technology",
        "Diploma in Seed Technology",
        "Diploma in Food Processing",
      ],
      careers: [
        "Agriculture Field Officer",
        "Horticulture Specialist",
        "Dairy / Poultry Manager",
        "Food Processing Technician",
        "Agri-entrepreneur / Farm Owner",
      ],
      scope:
        "Agri-tech, organic farming, sustainable food and agri-exports are booming — creating modern, well-paid rural careers.",
      skills: ["Practical mindset", "Observation", "Tech adoption", "Patience", "Entrepreneurship"],
    },
  },
  {
    id: "vocational",
    name: "Vocational Courses",
    tagline: "Career-ready skills in 1–2 years",
    icon: Scissors,
    tone: "sun",
    detail: {
      about:
        "Vocational courses focus on specific job-ready skills — perfect for students who want to start earning early or run their own venture.",
      eligibility: "Passed 10th",
      duration: "6 months to 2 years",
      admission: "Direct admission / institute test",
      whoShould: [
        "Skill-oriented students",
        "Aspiring entrepreneurs and freelancers",
        "Those seeking quick employability",
      ],
      courses: [
        "Fashion Design & Tailoring",
        "Beauty, Wellness & Hair Styling",
        "Hospitality, Hotel & Travel",
        "Graphic Design & Multimedia",
        "Mobile Repair, Web Design, Photography",
      ],
      careers: [
        "Designer / Stylist",
        "Beauty & Wellness Professional",
        "Hospitality Executive",
        "Freelance Creative",
        "Small Business Owner",
      ],
      scope:
        "India's services and creator economy is exploding — vocationally trained youth power retail, lifestyle, tourism and digital industries.",
      skills: ["Creativity", "Customer focus", "Discipline", "Adaptability", "Entrepreneurial drive"],
    },
  },
];

const OPTIONS_AFTER_12: Option[] = [
  {
    id: "engineering",
    name: "Engineering (B.E / B.Tech)",
    tagline: "Build the technology of tomorrow",
    icon: Cpu,
    tone: "warm",
    detail: {
      about:
        "A 4-year undergraduate engineering degree across many specialisations — the most popular STEM path for MPC students.",
      eligibility: "12th with PCM (minimum 45–60%)",
      duration: "4 years",
      admission: "JEE Main, JEE Advanced, BITSAT, EAMCET, state CETs",
      subjects: ["Mathematics", "Physics", "Programming", "Specialisation Core", "Project Work"],
      whoShould: [
        "Problem solvers with strong maths and logic",
        "Curious tinkerers who love how things work",
        "Aspirants of tech, core or research careers",
      ],
      exams: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "SRMJEEE", "State EAMCET / KCET"],
      courses: [
        "Computer Science & AI / Data Science",
        "Electronics & Communication",
        "Mechanical / Civil / Electrical",
        "Aerospace, Robotics, Biotech, Chemical",
      ],
      careers: [
        "Software / Product Engineer",
        "Core Engineer (Mech / Civil / EEE)",
        "Data Scientist & AI Engineer",
        "Research Scholar (MS / PhD)",
        "Tech Entrepreneur",
      ],
      scope:
        "Engineering remains a top global career — with booming demand in AI, cloud, EVs, semiconductors and sustainable tech.",
      skills: ["Problem solving", "Coding", "Mathematical thinking", "Teamwork", "Continuous learning"],
    },
  },
  {
    id: "medical",
    name: "Medical & Allied Health",
    tagline: "MBBS, BDS, Pharmacy, Nursing & more",
    icon: Stethoscope,
    tone: "cool",
    detail: {
      about:
        "Healthcare degrees for BiPC students — from MBBS and dentistry to pharmacy, nursing, physiotherapy and allied sciences.",
      eligibility: "12th with PCB / PCMB (50%+; 50%+ in PCB)",
      duration: "4 to 5.5 years (incl. internship)",
      admission: "NEET-UG (MBBS/BDS/AYUSH), institute-level for others",
      subjects: ["Anatomy", "Physiology", "Biochemistry", "Pharmacology", "Clinical Practice"],
      whoShould: [
        "Students committed to long-term medical study",
        "Empathetic learners who want to help people",
        "Aspirants of clinical or research healthcare careers",
      ],
      exams: ["NEET-UG", "AIIMS / JIPMER (via NEET)", "AACCP for Pharmacy", "State Nursing Entrance"],
      courses: [
        "MBBS, BDS, BAMS, BHMS",
        "B.Pharm / Pharm.D",
        "B.Sc Nursing",
        "BPT (Physiotherapy), B.Sc Allied Health",
      ],
      careers: [
        "Doctor / Surgeon / Specialist",
        "Dentist",
        "Pharmacist",
        "Nurse Practitioner",
        "Physiotherapist",
      ],
      scope:
        "Healthcare is a recession-proof, globally respected career with strong demand in India, the Middle East, UK and beyond.",
      skills: ["Empathy", "Stamina & resilience", "Sharp memory", "Decision making", "Communication"],
    },
  },
  {
    id: "commerce-mgmt",
    name: "Commerce & Management",
    tagline: "B.Com, BBA, CA, CS, CMA",
    icon: Briefcase,
    tone: "sun",
    detail: {
      about:
        "Undergraduate and professional commerce paths leading to careers in finance, accounting, business and management.",
      eligibility: "12th in any stream (Commerce preferred)",
      duration: "3 to 5 years",
      admission: "CUET, IPMAT, CA Foundation, CSEET, institute-level",
      subjects: ["Accountancy", "Economics", "Business Studies", "Taxation", "Management"],
      whoShould: [
        "Students who enjoy business, money and strategy",
        "Aspirants of CA, CS, CMA, CFA",
        "Future managers and entrepreneurs",
      ],
      exams: ["CUET", "IPMAT (IIM)", "NPAT", "CA Foundation", "CSEET", "CMA Foundation"],
      courses: [
        "B.Com (General / Honours / Analytics)",
        "BBA / BMS / BBM",
        "Integrated MBA (IPM)",
        "CA, CS, CMA",
      ],
      careers: [
        "Chartered Accountant",
        "Investment Banker / Analyst",
        "Marketing & HR Manager",
        "Entrepreneur / Consultant",
        "Banking & Finance Professional",
      ],
      scope:
        "Finance, fintech, consulting and global capability centres are hiring commerce graduates at record pace.",
      skills: ["Numerical ability", "Communication", "Leadership", "Analytical thinking", "Ethics"],
    },
  },
  {
    id: "law",
    name: "Law (BA LLB / BBA LLB)",
    tagline: "Justice, policy & corporate law",
    icon: Scale,
    tone: "warm",
    detail: {
      about:
        "A 5-year integrated law degree — preparing students for litigation, corporate law, judiciary and policy work.",
      eligibility: "12th in any stream (45%+)",
      duration: "5 years (integrated)",
      admission: "CLAT, AILET, LSAT India, university entrance",
      subjects: ["Constitutional Law", "Criminal Law", "Contract Law", "Corporate Law", "Jurisprudence"],
      whoShould: [
        "Strong readers and confident speakers",
        "Students passionate about justice and society",
        "Aspirants of judiciary, corporate or civil services",
      ],
      exams: ["CLAT", "AILET", "LSAT India", "SLAT", "MH CET Law"],
      courses: [
        "BA LLB (Hons)",
        "BBA LLB (Hons)",
        "B.Com LLB",
        "B.Sc LLB",
      ],
      careers: [
        "Advocate / Litigator",
        "Corporate Lawyer",
        "Judicial Officer / Judge",
        "Legal Consultant",
        "Civil Services (UPSC)",
      ],
      scope:
        "India's growing economy and global compliance landscape have made lawyers highly sought-after in firms, MNCs and government.",
      skills: ["Critical reasoning", "Public speaking", "Reading & writing", "Ethics", "Research"],
    },
  },
  {
    id: "arts-humanities-12",
    name: "Arts & Humanities",
    tagline: "BA in History, Psychology, Sociology, Economics",
    icon: BookOpen,
    tone: "cool",
    detail: {
      about:
        "A 3-year BA degree across humanities and social sciences — flexible, intellectually rich and a strong foundation for civil services and research.",
      eligibility: "12th in any stream",
      duration: "3 years (4 yrs Hons under NEP)",
      admission: "CUET-UG, university merit",
      subjects: ["History", "Political Science", "Psychology", "Sociology", "Economics", "Languages"],
      whoShould: [
        "Curious readers and thinkers",
        "Aspirants of UPSC, journalism, academia",
        "Students drawn to people and society",
      ],
      exams: ["CUET-UG", "DUET", "JNUEE", "TISS-NET (later)"],
      courses: [
        "BA (Hons) Psychology / Economics / History / Pol Sci",
        "BA Liberal Arts",
        "BA Mass Communication",
        "BA Social Work",
      ],
      careers: [
        "Civil Servant",
        "Psychologist & Counsellor",
        "Journalist / Editor",
        "Policy Researcher",
        "Academician",
      ],
      scope:
        "Humanities graduates lead in policy, media, ed-tech, UX research and social impact — fields growing rapidly worldwide.",
      skills: ["Critical reading", "Empathy", "Writing", "Research", "Communication"],
    },
  },
  {
    id: "pure-sciences",
    name: "Pure Sciences (B.Sc)",
    tagline: "Physics, Chemistry, Maths, Biology & more",
    icon: Microscope,
    tone: "sun",
    detail: {
      about:
        "A research-oriented 3-year B.Sc degree — the foundation for higher studies and careers in science and technology.",
      eligibility: "12th with Science (PCM / PCB / PCMB)",
      duration: "3 years (4 yrs Hons under NEP)",
      admission: "CUET-UG, NEST, IISER Aptitude, university merit",
      subjects: ["Core science specialisation", "Mathematics / Statistics", "Lab Practicals", "Computing"],
      whoShould: [
        "Curious scientific minds",
        "Aspirants of research, teaching or MS abroad",
        "Students who enjoy depth over breadth",
      ],
      exams: ["CUET-UG", "NEST", "IISER Aptitude", "ISI Admission Test"],
      courses: [
        "B.Sc Physics / Chemistry / Maths",
        "B.Sc Biotechnology / Microbiology",
        "B.Sc Statistics / Data Science",
        "Integrated M.Sc / BS-MS",
      ],
      careers: [
        "Research Scientist",
        "Data Analyst / Scientist",
        "Lab Specialist",
        "Educator / Professor",
        "Scientific Consultant",
      ],
      scope:
        "Pure sciences power R&D, pharma, biotech, AI and academia — with strong global demand for skilled scientists.",
      skills: ["Curiosity", "Patience", "Analytical thinking", "Research mindset", "Precision"],
    },
  },
  {
    id: "design",
    name: "Design (B.Des / Fashion / UX)",
    tagline: "NID, NIFT, product, UX, fashion & graphic design",
    icon: Pencil,
    tone: "warm",
    detail: {
      about:
        "A creative, studio-based 4-year degree in design — covering product, communication, fashion, UX and beyond.",
      eligibility: "12th in any stream",
      duration: "4 years",
      admission: "NID DAT, NIFT Entrance, UCEED, NATA (Arch), private institute tests",
      subjects: ["Design Thinking", "Sketching", "Studio Projects", "Material & Process", "User Research"],
      whoShould: [
        "Visually creative and observant students",
        "Storytellers who think in form and colour",
        "Aspirants of design-led product companies",
      ],
      exams: ["NID DAT", "NIFT Entrance", "UCEED", "CEED (later)", "Pearl, Srishti tests"],
      courses: [
        "B.Des Product / Communication / UX",
        "B.Des Fashion / Textile / Accessory",
        "BFA (Applied / Fine Arts)",
        "B.Arch (NATA)",
      ],
      careers: [
        "UX / Product Designer",
        "Fashion Designer",
        "Graphic / Brand Designer",
        "Industrial Designer",
        "Design Entrepreneur",
      ],
      scope:
        "Design is one of the fastest-growing creative careers — with strong demand in tech, fashion, lifestyle and consumer brands.",
      skills: ["Creativity", "Visual thinking", "Empathy for users", "Craft & detail", "Communication"],
    },
  },
  {
    id: "bca-it",
    name: "Computer Applications (BCA)",
    tagline: "Software, apps and IT careers",
    icon: Code2,
    tone: "cool",
    detail: {
      about:
        "A 3-year BCA degree — a practical, software-focused alternative to B.Tech CSE, often pursued with MCA later.",
      eligibility: "12th in any stream (Maths preferred)",
      duration: "3 years",
      admission: "CUET, university entrance, institute-level",
      subjects: ["Programming", "Data Structures", "Databases", "Web Development", "Networking"],
      whoShould: [
        "Students who love coding without heavy engineering math",
        "Aspirants of IT services, product and startup roles",
        "Future MCA / MBA candidates",
      ],
      exams: ["CUET-UG", "SET", "IPU CET", "Symbiosis / Christ tests"],
      courses: [
        "BCA (General / Cloud / Data Science / Cyber)",
        "B.Sc IT / Computer Science",
        "Integrated BCA + MCA",
      ],
      careers: [
        "Software Developer",
        "Web / App Developer",
        "Database Administrator",
        "Cyber Security Analyst",
        "IT Consultant",
      ],
      scope:
        "Global IT services and the SaaS / product boom keep BCA graduates in high demand across roles and geographies.",
      skills: ["Coding", "Logical thinking", "Curiosity for tech", "Teamwork", "Continuous learning"],
    },
  },
  {
    id: "hotel-mgmt",
    name: "Hotel Management & Hospitality",
    tagline: "Hotels, travel, cruise & culinary careers",
    icon: ChefHat,
    tone: "sun",
    detail: {
      about:
        "A 3–4 year degree in hospitality, hotel operations, culinary arts and travel — perfect for warm, service-driven personalities.",
      eligibility: "12th in any stream (50%+)",
      duration: "3 to 4 years",
      admission: "NCHMCT JEE, institute-level entrance",
      subjects: ["Front Office", "Food Production", "F&B Service", "Housekeeping", "Tourism & Travel"],
      whoShould: [
        "People-loving, energetic students",
        "Aspirants of global hospitality careers",
        "Creative cooks and event planners",
      ],
      exams: ["NCHMCT JEE", "IIHM eCHAT", "Oberoi STEP", "Institute tests"],
      courses: [
        "B.Sc Hospitality & Hotel Management",
        "BHM (Bachelor of Hotel Management)",
        "B.Sc Culinary Arts",
        "BBA Tourism & Travel",
      ],
      careers: [
        "Hotel Manager",
        "Chef / Culinary Specialist",
        "Cruise / Airline Hospitality",
        "Event & Banquet Manager",
        "Hospitality Entrepreneur",
      ],
      scope:
        "Global tourism, luxury hotels, cruise lines and experiential travel are creating roles worldwide for trained hospitality talent.",
      skills: ["Customer service", "Stamina", "Cultural awareness", "Teamwork", "Multitasking"],
    },
  },
  {
    id: "defence",
    name: "Defence & Civil Services",
    tagline: "NDA, CDS, UPSC & state services",
    icon: ShieldCheck,
    tone: "warm",
    detail: {
      about:
        "Prestigious paths to serve the nation — National Defence Academy after 12th, and Civil Services through graduation.",
      eligibility: "12th (PCM for NDA Air Force / Navy)",
      duration: "3 years (NDA) | 2+ years prep for UPSC",
      admission: "NDA Exam (UPSC), CDS (after graduation), UPSC Civil Services",
      whoShould: [
        "Disciplined, fit and patriotic students",
        "Aspirants of armed forces or administrative leadership",
        "Strong all-rounders with grit",
      ],
      exams: ["NDA & NA Exam", "CDS", "AFCAT", "UPSC Civil Services", "State PSCs"],
      courses: [
        "BA / B.Sc / B.Tech at NDA (3 years)",
        "Indian Military / Naval / Air Force Academy",
        "BA / B.Sc + UPSC preparation",
      ],
      careers: [
        "Army / Navy / Air Force Officer",
        "IAS / IPS / IFS Officer",
        "State Civil Services",
        "Para-military Officer",
        "Diplomatic Service",
      ],
      scope:
        "Defence and civil services offer unmatched prestige, lifelong stability and the chance to lead at the highest national level.",
      skills: ["Discipline", "Physical fitness", "Leadership", "Decision making", "Integrity"],
    },
  },
  {
    id: "agriculture-12",
    name: "Agriculture & Allied (B.Sc)",
    tagline: "Agri, horticulture, dairy, fisheries",
    icon: Sprout,
    tone: "cool",
    detail: {
      about:
        "4-year B.Sc (Hons) degrees in agriculture and allied sciences — ideal for BiPC students keen on food security and rural innovation.",
      eligibility: "12th with PCB / PCMB",
      duration: "4 years (Hons)",
      admission: "ICAR AIEEA UG, EAMCET (Agri), state agri university CETs",
      subjects: ["Agronomy", "Soil Science", "Horticulture", "Animal Husbandry", "Agri-business"],
      whoShould: [
        "Students passionate about farming and food",
        "Rural-rooted innovators and agri-entrepreneurs",
        "Aspirants of ICAR / state agri jobs",
      ],
      exams: ["ICAR AIEEA UG", "EAMCET Agri", "State Agriculture CETs"],
      courses: [
        "B.Sc (Hons) Agriculture",
        "B.Sc Horticulture",
        "B.V.Sc & A.H.",
        "B.F.Sc (Fisheries) / B.Sc Dairy Tech",
      ],
      careers: [
        "Agriculture Officer",
        "Horticulturist",
        "Veterinarian",
        "Agri-business Manager",
        "Agri-tech Entrepreneur",
      ],
      scope:
        "Agri-tech, sustainable farming and global food security are creating well-paid, future-ready careers in agriculture.",
      skills: ["Field aptitude", "Observation", "Tech adoption", "Patience", "Entrepreneurship"],
    },
  },
  {
    id: "aviation",
    name: "Aviation & Pilot Training",
    tagline: "Commercial pilot, aircraft maintenance, cabin crew",
    icon: Plane,
    tone: "sun",
    detail: {
      about:
        "Aviation careers cover commercial pilot licensing, aircraft maintenance engineering and cabin crew — combining tech, skill and travel.",
      eligibility: "12th with PCM (Pilot / AME); 12th any stream (Cabin Crew)",
      duration: "1.5 to 3 years (incl. flying hours)",
      admission: "DGCA medical, CPL training entrance, AME CET, institute selection",
      subjects: ["Aviation Theory", "Navigation", "Meteorology", "Aircraft Systems", "Safety & Regulations"],
      whoShould: [
        "Disciplined students fascinated by flight",
        "Travel lovers who thrive under responsibility",
        "Aspirants of global aviation careers",
      ],
      exams: ["DGCA CPL exams", "AME CET", "Airline Cadet Programmes"],
      courses: [
        "Commercial Pilot License (CPL)",
        "B.Sc Aviation",
        "Aircraft Maintenance Engineering (AME)",
        "Cabin Crew / Air Hostess Diploma",
      ],
      careers: [
        "Commercial Pilot",
        "Aircraft Maintenance Engineer",
        "Cabin Crew / Flight Attendant",
        "Airport Operations Manager",
        "Aviation Trainer",
      ],
      scope:
        "Global aviation is rebounding strongly — with pilot, MRO and cabin-crew shortages projected for the next decade.",
      skills: ["Discipline", "Calm under pressure", "Technical skill", "Communication", "Situational awareness"],
    },
  },
  {
    id: "teaching-12",
    name: "Teaching & Education (B.El.Ed / D.El.Ed)",
    tagline: "Become an educator for the next generation",
    icon: School,
    tone: "warm",
    detail: {
      about:
        "Integrated education degrees and diplomas that prepare students for school teaching at primary and secondary levels.",
      eligibility: "12th in any stream (50%+)",
      duration: "2 to 4 years",
      admission: "CUET, DU B.El.Ed entrance, state D.El.Ed / NTT tests",
      subjects: ["Child Psychology", "Pedagogy", "Curriculum & Assessment", "Subject Specialisation", "Practice Teaching"],
      whoShould: [
        "Patient, communicative and child-friendly students",
        "Aspirants of school teaching careers",
        "Those passionate about shaping young minds",
      ],
      exams: ["CUET", "DU B.El.Ed Entrance", "State D.El.Ed CETs"],
      courses: [
        "B.El.Ed (4 yrs)",
        "Integrated B.A./B.Sc. B.Ed (4 yrs)",
        "D.El.Ed / D.Ed (2 yrs)",
        "Nursery / Pre-primary Teacher Training",
      ],
      careers: [
        "Primary / Secondary School Teacher",
        "Special Educator",
        "Curriculum Designer",
        "Education Consultant",
        "Ed-tech Content Specialist",
      ],
      scope:
        "Education is a stable, respected career with growing global demand — including in ed-tech, online tutoring and international schools.",
      skills: ["Patience", "Communication", "Empathy", "Creativity", "Subject mastery"],
    },
  },
];

const OPTIONS_BY_LEVEL: Record<Level, Option[]> = {
  "10": OPTIONS_AFTER_10,
  "12": OPTIONS_AFTER_12,
};

const LEVEL_LABEL: Record<Level, string> = {
  "10": "After 10th",
  "12": "After 12th",
};

// ---------------- UI ----------------

type View =
  | { kind: "landing" }
  | { kind: "options"; level: Level }
  | { kind: "branches"; level: Level; optionId: string }
  | { kind: "detail"; level: Level; optionId: string; branchId?: string };

function InformationHub() {
  const [view, setView] = useState<View>({ kind: "landing" });

  const option = useMemo(() => {
    if (view.kind === "landing" || view.kind === "options") return undefined;
    return OPTIONS_BY_LEVEL[view.level].find((o) => o.id === view.optionId);
  }, [view]);

  const branch = useMemo(() => {
    if (view.kind !== "detail" || !view.branchId || !option?.branches) return undefined;
    return option.branches.find((b) => b.id === view.branchId);
  }, [view, option]);

  return (
    <div className="min-h-screen bg-hero">
      <SiteNav />

      {/* Floating educational icons */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <BookOpen className="absolute left-[6%] top-[18%] h-10 w-10 text-coral/30 animate-float" />
        <Lightbulb className="absolute right-[8%] top-[28%] h-12 w-12 text-plum/30 animate-float-slow" />
        <Compass className="absolute left-[10%] bottom-[12%] h-12 w-12 text-accent/40 animate-float" />
        <Sparkles className="absolute right-[12%] bottom-[20%] h-9 w-9 text-primary/40 animate-float-slow" />
        <GraduationCap className="absolute left-1/2 top-[6%] h-10 w-10 text-pink/40 animate-float" />
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 sm:pt-36">
        <Breadcrumbs view={view} option={option} branch={branch} onNavigate={setView} />

        <div key={viewKey(view)} className="animate-fade-in">
          {view.kind === "landing" && <LandingView onSelect={setView} />}
          {view.kind === "options" && (
            <OptionsView
              level={view.level}
              onSelect={setView}
              onBack={() => setView({ kind: "landing" })}
            />
          )}
          {view.kind === "branches" && option && (
            <BranchesView
              level={view.level}
              option={option}
              onSelect={setView}
              onBack={() => setView({ kind: "options", level: view.level })}
            />
          )}
          {view.kind === "detail" && option && (
            <DetailView
              option={option}
              branch={branch}
              onBack={() =>
                branch
                  ? setView({ kind: "branches", level: (view as { level: Level }).level, optionId: option.id })
                  : setView({ kind: "options", level: (view as { level: Level }).level })
              }
            />
          )}
        </div>
      </main>
    </div>
  );
}

function viewKey(v: View): string {
  if (v.kind === "landing") return "landing";
  if (v.kind === "options") return `options-${v.level}`;
  if (v.kind === "branches") return `branches-${v.level}-${v.optionId}`;
  return `detail-${v.level}-${v.optionId}-${v.branchId ?? ""}`;
}

function Breadcrumbs({
  view,
  option,
  branch,
  onNavigate,
}: {
  view: View;
  option?: Option;
  branch?: Branch;
  onNavigate: (v: View) => void;
}) {
  const level = view.kind !== "landing" ? view.level : undefined;
  return (
    <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm font-medium text-foreground/70">
      <Link to="/" className="hover:text-foreground">Home</Link>
      <ChevronRight className="h-4 w-4 opacity-60" />
      <button
        onClick={() => onNavigate({ kind: "landing" })}
        className={view.kind === "landing" ? "text-foreground" : "hover:text-foreground"}
      >
        Information Hub
      </button>
      {level && (
        <>
          <ChevronRight className="h-4 w-4 opacity-60" />
          <button
            onClick={() => onNavigate({ kind: "options", level })}
            className={view.kind === "options" ? "text-foreground" : "hover:text-foreground"}
          >
            {LEVEL_LABEL[level]}
          </button>
        </>
      )}
      {option && level && (
        <>
          <ChevronRight className="h-4 w-4 opacity-60" />
          <button
            onClick={() =>
              option.branches
                ? onNavigate({ kind: "branches", level, optionId: option.id })
                : onNavigate({ kind: "detail", level, optionId: option.id })
            }
            className={view.kind === "branches" ? "text-foreground" : "hover:text-foreground"}
          >
            {option.name}
          </button>
        </>
      )}
      {branch && (
        <>
          <ChevronRight className="h-4 w-4 opacity-60" />
          <span className="text-foreground">{branch.name}</span>
        </>
      )}
    </nav>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 text-center">
      <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-foreground/70">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        {eyebrow}
      </span>
      <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        {title.split(" ").map((w, i, arr) =>
          i === arr.length - 1 ? (
            <span key={i} className="text-gradient"> {w}</span>
          ) : (
            <span key={i}>{i > 0 ? " " : ""}{w}</span>
          ),
        )}
      </h1>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base text-foreground/70 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ---------------- Landing (After 10th / After 12th) ----------------

function LandingView({ onSelect }: { onSelect: (v: View) => void }) {
  const cards: {
    level: Level;
    title: string;
    subtitle: string;
    blurb: string;
    icon: Icon;
    tone: "warm" | "cool" | "sun";
    glyphs: Icon[];
  }[] = [
    {
      level: "10",
      title: "After 10th",
      subtitle: "Streams, diplomas & skill paths",
      blurb:
        "Discover Science, Commerce, Arts and skill-based options like Polytechnic, ITI, IIIT/RGUKT, Paramedical and more.",
      icon: GraduationCap,
      tone: "warm",
      glyphs: [Atom, Briefcase, Palette, Wrench],
    },
    {
      level: "12",
      title: "After 12th",
      subtitle: "Degrees, professional & career courses",
      blurb:
        "Explore Engineering, Medical, Commerce, Law, Design, Defence, Aviation, Pure Sciences, Hospitality and more.",
      icon: Rocket,
      tone: "cool",
      glyphs: [Cpu, Stethoscope, Scale, Plane],
    },
  ];

  return (
    <>
      <SectionHeader
        eyebrow="Information Hub"
        title="Choose Your Career Stage"
        subtitle="Pick where you are in your journey — we'll guide you through every stream, branch and career path."
      />
      <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
        {cards.map((c, i) => {
          const Icon = c.icon;
          return (
            <Reveal key={c.level} delay={i * 90}>
              <button
                onClick={() => onSelect({ kind: "options", level: c.level })}
                className="group relative h-full w-full overflow-hidden rounded-[2rem] glass-strong p-8 text-left transition-all duration-500 hover:-translate-y-2 hover:shadow-glow sm:p-10"
              >
                <div
                  aria-hidden
                  className={`absolute -right-20 -top-20 h-64 w-64 rounded-full ${TONE[c.tone]} opacity-40 blur-3xl transition-all duration-700 group-hover:opacity-70 group-hover:scale-110`}
                />
                <div
                  aria-hidden
                  className={`absolute -left-16 -bottom-16 h-48 w-48 rounded-full ${TONE[c.tone]} opacity-25 blur-3xl transition-all duration-700 group-hover:opacity-50`}
                />

                {/* Floating educational glyphs */}
                <div aria-hidden className="pointer-events-none absolute inset-0">
                  {c.glyphs.map((G, gi) => {
                    const positions = [
                      "right-6 top-8",
                      "right-16 top-24",
                      "right-10 bottom-24",
                      "right-24 bottom-10",
                    ];
                    return (
                      <G
                        key={gi}
                        className={`absolute ${positions[gi]} h-7 w-7 text-foreground/30 animate-float-slow`}
                        strokeWidth={2}
                      />
                    );
                  })}
                </div>

                <div className="relative flex items-center gap-4">
                  <div
                    className={`grid h-20 w-20 place-items-center rounded-3xl ${TONE[c.tone]} text-white shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className="h-10 w-10" strokeWidth={2.2} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-foreground/55">
                      Career stage
                    </p>
                    <h3 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                      {c.title}
                    </h3>
                  </div>
                </div>

                <p className="relative mt-5 text-base font-semibold text-foreground/80">
                  {c.subtitle}
                </p>
                <p className="relative mt-2 max-w-md text-sm text-foreground/70">
                  {c.blurb}
                </p>

                <div className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-white/70 px-5 py-2.5 text-sm font-bold text-primary shadow-soft backdrop-blur transition-all group-hover:gap-3 group-hover:bg-white">
                  Explore {c.title}
                  <ChevronRight className="h-4 w-4" />
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

function OptionCard({
  option,
  index,
  onClick,
}: {
  option: Option;
  index: number;
  onClick: () => void;
}) {
  const Icon = option.icon;
  return (
    <Reveal delay={index * 60}>
      <button
        onClick={onClick}
        className="group relative h-full w-full overflow-hidden rounded-3xl glass p-6 text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
      >
        <div
          aria-hidden
          className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${TONE[option.tone]} opacity-30 blur-2xl transition-all duration-500 group-hover:opacity-60`}
        />
        <div
          className={`relative grid h-14 w-14 place-items-center rounded-2xl ${TONE[option.tone]} text-white shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}
        >
          <Icon className="h-7 w-7" strokeWidth={2.2} />
        </div>
        <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{option.name}</h3>
        <p className="mt-1.5 text-sm text-foreground/70">{option.tagline}</p>
        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-3">
          Explore
          <ChevronRight className="h-4 w-4" />
        </div>
      </button>
    </Reveal>
  );
}

function OptionsView({
  level,
  onSelect,
  onBack,
}: {
  level: Level;
  onSelect: (v: View) => void;
  onBack: () => void;
}) {
  const options = OPTIONS_BY_LEVEL[level];
  return (
    <>
      <BackButton onClick={onBack} label="Information Hub" />
      <SectionHeader
        eyebrow={`Information Hub · ${LEVEL_LABEL[level]}`}
        title={`Main Career Options ${LEVEL_LABEL[level]}`}
        subtitle="Pick a path to explore streams, sub-branches and detailed career guidance crafted just for you."
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((opt, i) => (
          <OptionCard
            key={opt.id}
            option={opt}
            index={i}
            onClick={() =>
              opt.branches
                ? onSelect({ kind: "branches", level, optionId: opt.id })
                : onSelect({ kind: "detail", level, optionId: opt.id })
            }
          />
        ))}
      </div>
    </>
  );
}

function BranchesView({
  level,
  option,
  onSelect,
  onBack,
}: {
  level: Level;
  option: Option;
  onSelect: (v: View) => void;
  onBack: () => void;
}) {
  const Icon = option.icon;
  return (
    <>
      <BackButton onClick={onBack} label={`All ${LEVEL_LABEL[level]} Options`} />
      <Reveal>
        <div className="mb-10 flex flex-col items-center text-center">
          <div className={`grid h-16 w-16 place-items-center rounded-2xl ${TONE[option.tone]} text-white shadow-glow`}>
            <Icon className="h-8 w-8" strokeWidth={2.2} />
          </div>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {option.name}
          </h1>
          <p className="mt-3 max-w-xl text-foreground/70">
            Choose a sub-branch to see complete career details.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {option.branches!.map((b, i) => {
          const BIcon = b.icon;
          return (
            <Reveal key={b.id} delay={i * 70}>
              <button
                onClick={() => onSelect({ kind: "detail", level, optionId: option.id, branchId: b.id })}
                className="group relative h-full w-full overflow-hidden rounded-3xl glass p-6 text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
              >
                <div
                  aria-hidden
                  className={`absolute -left-10 -bottom-10 h-32 w-32 rounded-full ${TONE[b.tone]} opacity-30 blur-2xl transition-all duration-500 group-hover:opacity-60`}
                />
                <div
                  className={`relative grid h-14 w-14 place-items-center rounded-2xl ${TONE[b.tone]} text-white shadow-glow transition-transform duration-500 group-hover:scale-110`}
                >
                  <BIcon className="h-7 w-7" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{b.name}</h3>
                <p className="mt-1.5 text-sm text-foreground/70">{b.tagline}</p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-3">
                  View Details
                  <ChevronRight className="h-4 w-4" />
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-semibold text-foreground/80 transition-all hover:-translate-x-0.5 hover:text-foreground"
    >
      <ArrowLeft className="h-4 w-4" />
      Back to {label}
    </button>
  );
}

function InfoBlock({
  icon: Icon,
  title,
  children,
  tone = "warm",
}: {
  icon: Icon;
  title: string;
  children: React.ReactNode;
  tone?: "warm" | "cool" | "sun";
}) {
  return (
    <div className="relative h-full overflow-hidden rounded-2xl glass p-6">
      <div
        aria-hidden
        className={`absolute -right-8 -top-8 h-24 w-24 rounded-full ${TONE[tone]} opacity-25 blur-2xl`}
      />
      <div className="relative flex items-center gap-3">
        <div className={`grid h-10 w-10 place-items-center rounded-xl ${TONE[tone]} text-white shadow-soft`}>
          <Icon className="h-5 w-5" strokeWidth={2.4} />
        </div>
        <h3 className="font-display text-lg font-bold tracking-tight">{title}</h3>
      </div>
      <div className="relative mt-4 text-sm leading-relaxed text-foreground/80">{children}</div>
    </div>
  );
}

function PillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((it) => (
        <li
          key={it}
          className="rounded-full bg-secondary/60 px-3 py-1.5 text-xs font-semibold text-secondary-foreground"
        >
          {it}
        </li>
      ))}
    </ul>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2">
          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

function DetailView({
  option,
  branch,
  onBack,
}: {
  option: Option;
  branch?: Branch;
  onBack: () => void;
}) {
  const node = branch ?? option;
  const detail = (branch?.detail ?? option.detail)!;
  const Icon = node.icon;
  const tone = node.tone;

  return (
    <>
      <BackButton onClick={onBack} label={branch ? option.name : "All Options"} />

      <Reveal>
        <header className="relative mb-10 overflow-hidden rounded-3xl glass-strong p-8 sm:p-10">
          <div
            aria-hidden
            className={`absolute -right-16 -top-16 h-56 w-56 rounded-full ${TONE[tone]} opacity-40 blur-3xl`}
          />
          <div
            aria-hidden
            className={`absolute -left-16 -bottom-16 h-56 w-56 rounded-full ${TONE[tone]} opacity-25 blur-3xl`}
          />
          <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${TONE[tone]} text-white shadow-glow`}>
              <Icon className="h-8 w-8" strokeWidth={2.2} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-foreground/60">
                {branch ? option.name : "Information Hub"}
              </p>
              <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {node.name}
              </h1>
              <p className="mt-2 text-foreground/75">{node.tagline}</p>
            </div>
          </div>

          {(detail.eligibility || detail.duration || detail.admission) && (
            <div className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {detail.eligibility && (
                <MetaPill label="Eligibility" value={detail.eligibility} />
              )}
              {detail.duration && <MetaPill label="Duration" value={detail.duration} />}
              {detail.admission && <MetaPill label="Admission" value={detail.admission} />}
            </div>
          )}
        </header>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Reveal delay={60}>
          <InfoBlock icon={BookOpen} title="About this Branch" tone="warm">
            <p>{detail.about}</p>
          </InfoBlock>
        </Reveal>

        {detail.subjects && (
          <Reveal delay={120}>
            <InfoBlock icon={GraduationCap} title="Subjects" tone="cool">
              <PillList items={detail.subjects} />
            </InfoBlock>
          </Reveal>
        )}

        <Reveal delay={180}>
          <InfoBlock icon={Users} title="Who Should Choose It" tone="sun">
            <BulletList items={detail.whoShould} />
          </InfoBlock>
        </Reveal>

        {detail.exams && detail.exams.length > 0 && (
          <Reveal delay={240}>
            <InfoBlock icon={Target} title="Entrance Exams" tone="warm">
              <PillList items={detail.exams} />
            </InfoBlock>
          </Reveal>
        )}

        <Reveal delay={300}>
          <InfoBlock icon={Award} title="Courses Available" tone="cool">
            <BulletList items={detail.courses} />
          </InfoBlock>
        </Reveal>

        <Reveal delay={360}>
          <InfoBlock icon={Briefcase} title="Career Opportunities" tone="sun">
            <BulletList items={detail.careers} />
          </InfoBlock>
        </Reveal>

        <Reveal delay={420}>
          <InfoBlock icon={Rocket} title="Future Scope" tone="warm">
            <p>{detail.scope}</p>
          </InfoBlock>
        </Reveal>

        <Reveal delay={480}>
          <InfoBlock icon={Sparkles} title="Required Skills" tone="cool">
            <PillList items={detail.skills} />
          </InfoBlock>
        </Reveal>

        {detail.exams && officialResources(detail.exams).length > 0 && (
          <Reveal delay={540}>
            <InfoBlock icon={Globe} title="🌐 Official Resources" tone="warm">
              <ul className="space-y-3">
                {officialResources(detail.exams).map(({ exam, body }) => (
                  <li key={exam} className="rounded-xl bg-white/70 px-4 py-3 shadow-soft">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-foreground/55">
                      {exam} · Official Website
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-foreground">{body}</p>
                  </li>
                ))}
              </ul>
            </InfoBlock>
          </Reveal>
        )}
      </div>
    </>
  );
}

function officialResources(exams: string[]): { exam: string; body: string }[] {
  const seen = new Set<string>();
  const out: { exam: string; body: string }[] = [];
  for (const raw of exams) {
    const body = officialBodyFor(raw);
    if (!body) continue;
    const key = `${raw}|${body}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ exam: raw, body });
  }
  return out;
}

function officialBodyFor(exam: string): string | null {
  const e = exam.toLowerCase();
  if (e.includes("jee")) return "National Testing Agency (NTA)";
  if (e.includes("neet")) return "National Testing Agency (NTA)";
  if (e.includes("gate")) return "IIT / IISc (Organizing Institute)";
  if (e.includes("bitsat")) return "BITS Pilani Admissions";
  if (e.includes("ap eapcet") || e.includes("ap eamcet")) return "APSCHE";
  if (e.includes("ts eapcet") || e.includes("ts eamcet")) return "TGCHE";
  if (e.includes("eamcet") || e.includes("eapcet")) return "APSCHE / TGCHE";
  if (e.includes("cuet")) return "National Testing Agency (NTA)";
  if (e.includes("clat")) return "Consortium of National Law Universities";
  if (e.includes("nda")) return "Union Public Service Commission (UPSC)";
  if (e.includes("nift")) return "National Testing Agency (NTA)";
  if (e.includes("nid")) return "National Institute of Design";
  return null;
}

function MetaPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/70 px-4 py-3 shadow-soft backdrop-blur">
      <p className="text-[10px] font-bold uppercase tracking-wider text-foreground/55">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
