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
          "Explore career options after 10th — streams, sub-branches and detailed guidance for every path.",
      },
      { property: "og:title", content: "Information Hub — MyCareerBuddy" },
      {
        property: "og:description",
        content: "Interactive career guidance for students after 10th class.",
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

const TONE: Record<"warm" | "cool" | "sun", string> = {
  warm: "bg-warm",
  cool: "bg-cool",
  sun: "bg-sun",
};

const OPTIONS: Option[] = [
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
          skills: [
            "Critical reading",
            "Strong writing",
            "Empathy",
            "Public speaking",
            "Research",
          ],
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
          skills: [
            "Empathy",
            "Active listening",
            "Observation",
            "Patience",
            "Communication",
          ],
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
          subjects: ["English Literature", "Sanskrit / Hindi / Telugu / Foreign Language", "History", "Optional Humanities", "English"],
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
          subjects: ["Fine Arts / Music / Dance", "History of Art", "English", "Optional Humanities", "Second Language"],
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

// ---------------- UI ----------------

type View =
  | { kind: "options" }
  | { kind: "branches"; optionId: string }
  | { kind: "detail"; optionId: string; branchId?: string };

function InformationHub() {
  const [view, setView] = useState<View>({ kind: "options" });

  const option = useMemo(
    () =>
      view.kind !== "options"
        ? OPTIONS.find((o) => o.id === view.optionId)
        : undefined,
    [view],
  );
  const branch = useMemo(
    () =>
      view.kind === "detail" && view.branchId && option?.branches
        ? option.branches.find((b) => b.id === view.branchId)
        : undefined,
    [view, option],
  );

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

        {view.kind === "options" && <OptionsView onSelect={setView} />}
        {view.kind === "branches" && option && (
          <BranchesView option={option} onSelect={setView} onBack={() => setView({ kind: "options" })} />
        )}
        {view.kind === "detail" && option && (
          <DetailView
            option={option}
            branch={branch}
            onBack={() =>
              branch
                ? setView({ kind: "branches", optionId: option.id })
                : setView({ kind: "options" })
            }
          />
        )}
      </main>
    </div>
  );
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
  return (
    <nav className="mb-8 flex flex-wrap items-center gap-2 text-sm font-medium text-foreground/70">
      <Link to="/" className="hover:text-foreground">Home</Link>
      <ChevronRight className="h-4 w-4 opacity-60" />
      <button
        onClick={() => onNavigate({ kind: "options" })}
        className="hover:text-foreground"
      >
        Information Hub
      </button>
      <ChevronRight className="h-4 w-4 opacity-60" />
      <button
        onClick={() => onNavigate({ kind: "options" })}
        className={view.kind === "options" ? "text-foreground" : "hover:text-foreground"}
      >
        After 10th
      </button>
      {option && (
        <>
          <ChevronRight className="h-4 w-4 opacity-60" />
          <button
            onClick={() =>
              option.branches
                ? onNavigate({ kind: "branches", optionId: option.id })
                : onNavigate({ kind: "detail", optionId: option.id })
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

function OptionsView({ onSelect }: { onSelect: (v: View) => void }) {
  return (
    <>
      <SectionHeader
        eyebrow="Information Hub · After 10th"
        title="Main Career Options After 10th"
        subtitle="Pick a path to explore streams, sub-branches and detailed career guidance crafted just for you."
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {OPTIONS.map((opt, i) => (
          <OptionCard
            key={opt.id}
            option={opt}
            index={i}
            onClick={() =>
              opt.branches
                ? onSelect({ kind: "branches", optionId: opt.id })
                : onSelect({ kind: "detail", optionId: opt.id })
            }
          />
        ))}
      </div>
    </>
  );
}

function BranchesView({
  option,
  onSelect,
  onBack,
}: {
  option: Option;
  onSelect: (v: View) => void;
  onBack: () => void;
}) {
  const Icon = option.icon;
  return (
    <>
      <BackButton onClick={onBack} label="All Options" />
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
                onClick={() => onSelect({ kind: "detail", optionId: option.id, branchId: b.id })}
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
      </div>
    </>
  );
}

function MetaPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/70 px-4 py-3 shadow-soft backdrop-blur">
      <p className="text-[10px] font-bold uppercase tracking-wider text-foreground/55">{label}</p>
      <p className="mt-0.5 text-sm font-semibold text-foreground">{value}</p>
    </div>
  );
}
