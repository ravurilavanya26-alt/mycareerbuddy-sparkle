import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type ComponentType } from "react";
import {
  Code2,
  MessageCircle,
  HeartHandshake,
  Laptop,
  Brain,
  Briefcase,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  Lightbulb,
  Target,
  Compass,
  Rocket,
  Mic,
  Presentation,
  Ear,
  PenLine,
  Users,
  Clock,
  Puzzle,
  Scale,
  Shuffle,
  FileText,
  Globe,
  Search,
  Bot,
  ShieldCheck,
  Mail,
  Calculator,
  Network,
  Languages,
  GitBranch,
  ClipboardList,
  Handshake,
  Building2,
  GraduationCap,
} from "lucide-react";
import { SiteNav } from "@/components/SiteNav";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/skill-development")({
  head: () => ({
    meta: [
      { title: "Skill Development — MyCareerBuddy" },
      {
        name: "description",
        content:
          "Discover the essential skills students need for education, career growth and future success — programming, communication, soft skills, digital, aptitude and career readiness.",
      },
      { property: "og:title", content: "Skill Development — MyCareerBuddy" },
      {
        property: "og:description",
        content:
          "Explore skill categories that complement your chosen career path and prepare you for the future.",
      },
    ],
  }),
  component: SkillDevelopment,
});

// ---------------- Types & Data ----------------

type Icon = ComponentType<{ className?: string; strokeWidth?: number }>;
type Tone = "warm" | "cool" | "sun";

type DetailSection = { label: string; body: string | string[] };

type SubSkill = {
  id: string;
  title: string;
  icon: Icon;
  tone: Tone;
  blurb: string;
  sections: DetailSection[];
};

type Category = {
  id: string;
  title: string;
  icon: Icon;
  tone: Tone;
  description: string;
  illustration: string; // emoji cluster used as decorative illustration
  subSkills: SubSkill[];
};

const CATEGORIES: Category[] = [
  {
    id: "programming",
    title: "Programming Skills",
    icon: Code2,
    tone: "cool",
    description:
      "Learn programming languages that are widely used to build software, websites, mobile applications and modern technologies.",
    illustration: "</>",
    subSkills: [
      {
        id: "java",
        title: "Java",
        icon: Code2,
        tone: "cool",
        blurb: "A versatile, object-oriented language trusted for enterprise systems.",
        sections: [
          {
            label: "What is it?",
            body: "A class-based, object-oriented language that runs on a virtual machine, allowing the same code to work across different operating systems.",
          },
          {
            label: "Where is it used?",
            body: "Banking software, Android applications, large business systems, e-commerce platforms and backend services.",
          },
          {
            label: "Who should learn it?",
            body: "Students aiming for product-based companies, backend engineering or Android development roles.",
          },
          {
            label: "Career fields where it is useful",
            body: [
              "Software Engineering",
              "Android Development",
              "Backend Development",
              "Banking & Finance Tech",
              "Enterprise Application Development",
            ],
          },
        ],
      },
      {
        id: "python",
        title: "Python",
        icon: Code2,
        tone: "warm",
        blurb: "Readable and beginner friendly — the language of modern AI.",
        sections: [
          {
            label: "What is it?",
            body: "A high-level language known for its clean, English-like syntax that lets learners focus on solving problems instead of fighting the code.",
          },
          {
            label: "Where is it used?",
            body: "Artificial intelligence, data analysis, web backends, automation scripts, scientific research and education.",
          },
          {
            label: "Who should learn it?",
            body: "Beginners starting their coding journey and students curious about AI, data and research-driven careers.",
          },
          {
            label: "Career fields where it is useful",
            body: [
              "Data Science",
              "Machine Learning & AI",
              "Web Development",
              "Automation & Scripting",
              "Research & Analytics",
            ],
          },
        ],
      },
      {
        id: "c",
        title: "C",
        icon: Code2,
        tone: "sun",
        blurb: "The foundation language behind operating systems and embedded devices.",
        sections: [
          {
            label: "What is it?",
            body: "A compact, low-level language that gives close control over memory and hardware — the parent of many modern languages.",
          },
          {
            label: "Where is it used?",
            body: "Operating systems, embedded devices, microcontrollers, compilers and performance-sensitive software.",
          },
          {
            label: "Who should learn it?",
            body: "Students who want to truly understand how computers work under the hood before moving to higher-level languages.",
          },
          {
            label: "Career fields where it is useful",
            body: [
              "Embedded Systems",
              "Operating System Development",
              "Firmware Engineering",
              "Hardware-level Programming",
            ],
          },
        ],
      },
      {
        id: "cpp",
        title: "C++",
        icon: Code2,
        tone: "cool",
        blurb: "Power and performance for games, graphics and competitive coding.",
        sections: [
          {
            label: "What is it?",
            body: "An extension of C that adds object-oriented features, balancing low-level speed with high-level structure.",
          },
          {
            label: "Where is it used?",
            body: "Game engines, graphic-intensive software, trading systems, simulations and competitive programming.",
          },
          {
            label: "Who should learn it?",
            body: "Students passionate about gaming, simulations or aiming to crack competitive coding contests.",
          },
          {
            label: "Career fields where it is useful",
            body: [
              "Game Development",
              "Graphics & Simulation",
              "Competitive Programming",
              "High-Performance Systems",
            ],
          },
        ],
      },
      {
        id: "javascript",
        title: "JavaScript",
        icon: Code2,
        tone: "warm",
        blurb: "The language that brings the web to life across every browser.",
        sections: [
          {
            label: "What is it?",
            body: "The programming language of the web — it makes pages interactive and also runs on servers, mobile apps and even smart devices.",
          },
          {
            label: "Where is it used?",
            body: "Websites, web applications, mobile apps, real-time dashboards and modern interactive interfaces.",
          },
          {
            label: "Who should learn it?",
            body: "Students who enjoy designing interactive experiences and want to build complete websites or apps.",
          },
          {
            label: "Career fields where it is useful",
            body: [
              "Frontend Development",
              "Full-Stack Web Development",
              "Mobile App Development",
              "UI Engineering",
            ],
          },
        ],
      },
      {
        id: "sql",
        title: "SQL",
        icon: Code2,
        tone: "sun",
        blurb: "Talk to data — the universal language for databases.",
        sections: [
          {
            label: "What is it?",
            body: "A simple query language used to store, fetch and organise structured data inside databases.",
          },
          {
            label: "Where is it used?",
            body: "Almost every digital product — banking, e-commerce, healthcare records, analytics dashboards and reporting systems.",
          },
          {
            label: "Who should learn it?",
            body: "Every student in tech, analytics or business roles where decisions depend on data.",
          },
          {
            label: "Career fields where it is useful",
            body: [
              "Data Analytics",
              "Backend Development",
              "Business Intelligence",
              "Database Administration",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "communication",
    title: "Communication Skills",
    icon: MessageCircle,
    tone: "warm",
    description:
      "Develop speaking, listening and presentation abilities to communicate ideas effectively in education and professional environments.",
    illustration: "💬",
    subSkills: [
      {
        id: "english",
        title: "English Communication",
        icon: Languages,
        tone: "warm",
        blurb: "Express yourself confidently in the global language of opportunity.",
        sections: [
          {
            label: "Short Description",
            body: "Using English clearly and naturally in everyday conversations, classrooms and workplaces.",
          },
          {
            label: "Importance",
            body: "Opens access to higher education, international content, scholarships and a wider professional world.",
          },
          {
            label: "Career Relevance",
            body: "Useful in IT, customer-facing roles, research, journalism, teaching and almost every modern profession.",
          },
        ],
      },
      {
        id: "public-speaking",
        title: "Public Speaking",
        icon: Mic,
        tone: "cool",
        blurb: "Speak in front of a crowd with calm, clarity and confidence.",
        sections: [
          {
            label: "Short Description",
            body: "The ability to share your thoughts before an audience without nervousness, using voice and body language well.",
          },
          {
            label: "Importance",
            body: "Builds self-belief, leadership presence and the courage to share ideas in seminars, events and meetings.",
          },
          {
            label: "Career Relevance",
            body: "Highly valued in management, sales, teaching, politics, entrepreneurship and team leadership roles.",
          },
        ],
      },
      {
        id: "presentation",
        title: "Presentation Skills",
        icon: Presentation,
        tone: "sun",
        blurb: "Turn complex ideas into clear, engaging stories.",
        sections: [
          {
            label: "Short Description",
            body: "Combining visuals, structure and delivery to explain a topic so the audience easily understands and remembers it.",
          },
          {
            label: "Importance",
            body: "Helps in projects, viva exams, internships and any moment where ideas need to be sold convincingly.",
          },
          {
            label: "Career Relevance",
            body: "Essential for engineers, designers, consultants, marketers, founders and educators.",
          },
        ],
      },
      {
        id: "active-listening",
        title: "Active Listening",
        icon: Ear,
        tone: "warm",
        blurb: "Listen to understand — the quiet half of great communication.",
        sections: [
          {
            label: "Short Description",
            body: "Fully focusing on the speaker, understanding their meaning, and responding thoughtfully instead of just waiting to reply.",
          },
          {
            label: "Importance",
            body: "Reduces misunderstandings, builds trust and helps you learn faster from teachers, mentors and teammates.",
          },
          {
            label: "Career Relevance",
            body: "Critical for counsellors, doctors, designers, managers and anyone who works closely with people.",
          },
        ],
      },
      {
        id: "writing",
        title: "Professional Writing",
        icon: PenLine,
        tone: "cool",
        blurb: "Write clear emails, reports and messages that get a response.",
        sections: [
          {
            label: "Short Description",
            body: "Writing in a polite, structured and to-the-point style suited for academic and workplace situations.",
          },
          {
            label: "Importance",
            body: "Most professional decisions today happen over written messages — clarity in writing creates a strong impression.",
          },
          {
            label: "Career Relevance",
            body: "Useful for every job — corporate roles, research, content, support, administration and freelancing.",
          },
        ],
      },
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    icon: HeartHandshake,
    tone: "sun",
    description:
      "Strengthen personal qualities that improve teamwork, leadership, adaptability and workplace success.",
    illustration: "🤝",
    subSkills: [
      {
        id: "leadership",
        title: "Leadership",
        icon: Sparkles,
        tone: "warm",
        blurb: "Guide and inspire others toward a shared goal.",
        sections: [
          {
            label: "Short Description",
            body: "Taking responsibility, making decisions and motivating a group to move forward together — even in difficult moments.",
          },
          {
            label: "Importance",
            body: "Shapes confident individuals who can take initiative instead of waiting for instructions.",
          },
          {
            label: "Career Relevance",
            body: "Opens doors to team-lead, managerial and entrepreneurial paths across every industry.",
          },
        ],
      },
      {
        id: "teamwork",
        title: "Teamwork",
        icon: Users,
        tone: "cool",
        blurb: "Achieve more together than you ever could alone.",
        sections: [
          {
            label: "Short Description",
            body: "Cooperating with people of different strengths, opinions and backgrounds to reach a common outcome.",
          },
          {
            label: "Importance",
            body: "Almost every modern project — academic or professional — depends on smooth collaboration.",
          },
          {
            label: "Career Relevance",
            body: "Highly valued in engineering teams, hospitals, research groups, startups and creative studios.",
          },
        ],
      },
      {
        id: "time-management",
        title: "Time Management",
        icon: Clock,
        tone: "sun",
        blurb: "Make your hours work for you, not against you.",
        sections: [
          {
            label: "Short Description",
            body: "Planning your day, prioritising tasks and finishing important work without last-minute stress.",
          },
          {
            label: "Importance",
            body: "Helps balance studies, hobbies, rest and skill-building without burning out.",
          },
          {
            label: "Career Relevance",
            body: "A non-negotiable skill in every fast-paced career — IT, healthcare, business, design and beyond.",
          },
        ],
      },
      {
        id: "problem-solving",
        title: "Problem Solving",
        icon: Puzzle,
        tone: "warm",
        blurb: "Break a big challenge into small, solvable steps.",
        sections: [
          {
            label: "Short Description",
            body: "Calmly analysing a situation, exploring options and choosing the best possible action.",
          },
          {
            label: "Importance",
            body: "Trains the mind to face new challenges with curiosity instead of fear.",
          },
          {
            label: "Career Relevance",
            body: "Core skill for engineers, doctors, analysts, designers, founders and consultants.",
          },
        ],
      },
      {
        id: "critical-thinking",
        title: "Critical Thinking",
        icon: Scale,
        tone: "cool",
        blurb: "Question, evaluate and form your own informed opinions.",
        sections: [
          {
            label: "Short Description",
            body: "Looking at information carefully, checking facts and deciding what is logical instead of believing everything at face value.",
          },
          {
            label: "Importance",
            body: "Protects you from misinformation and helps make wise decisions in studies and life.",
          },
          {
            label: "Career Relevance",
            body: "Vital for research, journalism, law, finance, medicine and policy-making.",
          },
        ],
      },
      {
        id: "adaptability",
        title: "Adaptability",
        icon: Shuffle,
        tone: "sun",
        blurb: "Stay calm and useful when situations change suddenly.",
        sections: [
          {
            label: "Short Description",
            body: "Adjusting your approach quickly when plans, tools or environments change.",
          },
          {
            label: "Importance",
            body: "The world and technology are evolving fast — adaptable students thrive while others struggle.",
          },
          {
            label: "Career Relevance",
            body: "Essential in startups, IT, healthcare and any field touched by rapid change.",
          },
        ],
      },
    ],
  },
  {
    id: "digital",
    title: "Digital Skills",
    icon: Laptop,
    tone: "cool",
    description:
      "Build essential digital knowledge required for education, online learning and today's technology-driven world.",
    illustration: "💻",
    subSkills: [
      {
        id: "ms-office",
        title: "MS Office",
        icon: FileText,
        tone: "warm",
        blurb: "Documents, spreadsheets and slides — the everyday office toolkit.",
        sections: [
          {
            label: "Short Description",
            body: "A set of widely-used productivity tools for writing documents, organising data and creating slideshows.",
          },
          {
            label: "Uses",
            body: "Project reports, assignments, budgeting sheets, classroom presentations and official paperwork.",
          },
          {
            label: "Benefits",
            body: "Makes work look neat and professional, saves time, and is expected in almost every job and college.",
          },
        ],
      },
      {
        id: "google-workspace",
        title: "Google Workspace",
        icon: Globe,
        tone: "cool",
        blurb: "Collaborate in real time from anywhere on any device.",
        sections: [
          {
            label: "Short Description",
            body: "A cloud-based set of tools like Docs, Sheets, Slides, Drive and Meet that work directly in the browser.",
          },
          {
            label: "Uses",
            body: "Group projects, shared notes, online classes, study planning and remote teamwork.",
          },
          {
            label: "Benefits",
            body: "Automatic saving, easy sharing and the ability to work together with classmates without sending files back and forth.",
          },
        ],
      },
      {
        id: "internet-research",
        title: "Internet Research",
        icon: Search,
        tone: "sun",
        blurb: "Find trustworthy answers in an ocean of online information.",
        sections: [
          {
            label: "Short Description",
            body: "The skill of searching smartly, using keywords well and judging which sources are reliable.",
          },
          {
            label: "Uses",
            body: "Project work, exam preparation, college and scholarship research, and exploring career options.",
          },
          {
            label: "Benefits",
            body: "Saves hours of time and helps build independent, self-learning students.",
          },
        ],
      },
      {
        id: "ai-tools",
        title: "AI Tools",
        icon: Bot,
        tone: "warm",
        blurb: "Use modern AI as a thinking partner — not as a shortcut.",
        sections: [
          {
            label: "Short Description",
            body: "Smart software that can help summarise topics, draft ideas, explain concepts and assist with creative tasks.",
          },
          {
            label: "Uses",
            body: "Learning new subjects, brainstorming projects, improving writing and exploring career fields.",
          },
          {
            label: "Benefits",
            body: "Boosts learning speed and creativity when used responsibly alongside your own effort and thinking.",
          },
        ],
      },
      {
        id: "cyber-safety",
        title: "Cyber Safety",
        icon: ShieldCheck,
        tone: "cool",
        blurb: "Stay safe and private in the digital world.",
        sections: [
          {
            label: "Short Description",
            body: "Habits and awareness that protect your data, accounts and identity online.",
          },
          {
            label: "Uses",
            body: "Choosing strong passwords, avoiding scams, safe browsing and protecting social media accounts.",
          },
          {
            label: "Benefits",
            body: "Keeps you safe from fraud, identity theft and online harassment — a must-have life skill today.",
          },
        ],
      },
      {
        id: "email",
        title: "Email Etiquette",
        icon: Mail,
        tone: "sun",
        blurb: "Write polite, professional emails that get noticed.",
        sections: [
          {
            label: "Short Description",
            body: "The right way to write formal emails — clear subject line, respectful tone and proper structure.",
          },
          {
            label: "Uses",
            body: "Reaching out to professors, applying for internships, contacting recruiters and official communication.",
          },
          {
            label: "Benefits",
            body: "Creates a strong first impression and shows that you are responsible and ready for professional spaces.",
          },
        ],
      },
    ],
  },
  {
    id: "aptitude",
    title: "Aptitude & Reasoning",
    icon: Brain,
    tone: "warm",
    description:
      "Improve logical thinking, analytical ability and problem-solving skills useful for competitive exams and careers.",
    illustration: "🧠",
    subSkills: [
      {
        id: "quant",
        title: "Quantitative Aptitude",
        icon: Calculator,
        tone: "warm",
        blurb: "Solve numerical problems quickly and confidently.",
        sections: [
          {
            label: "Short Description",
            body: "Mental maths, calculation tricks and reasoning with numbers, percentages, time and data.",
          },
          {
            label: "Importance",
            body: "Strengthens the analytical mind and is a major section of almost every competitive and placement exam.",
          },
          {
            label: "Career Relevance",
            body: "Useful for banking, government jobs, IT placements, MBA entrance and finance roles.",
          },
        ],
      },
      {
        id: "logical",
        title: "Logical Reasoning",
        icon: Network,
        tone: "cool",
        blurb: "Spot patterns, sequences and relationships fast.",
        sections: [
          {
            label: "Short Description",
            body: "Solving puzzle-like questions about patterns, arrangements, coding-decoding and direction sense.",
          },
          {
            label: "Importance",
            body: "Trains the brain to break complex situations into smaller logical steps.",
          },
          {
            label: "Career Relevance",
            body: "Important for placements, civil services, law entrances and engineering interviews.",
          },
        ],
      },
      {
        id: "verbal",
        title: "Verbal Ability",
        icon: Languages,
        tone: "sun",
        blurb: "Understand language passages and use words with precision.",
        sections: [
          {
            label: "Short Description",
            body: "Working with grammar, vocabulary, sentence structure and reading comprehension.",
          },
          {
            label: "Importance",
            body: "Sharpens reading and writing — useful in almost every exam, interview and professional task.",
          },
          {
            label: "Career Relevance",
            body: "Highly valued in MBA, law, civil services, content writing and management careers.",
          },
        ],
      },
      {
        id: "analytical",
        title: "Analytical Thinking",
        icon: GitBranch,
        tone: "warm",
        blurb: "Break down information and draw smart conclusions.",
        sections: [
          {
            label: "Short Description",
            body: "Looking at data, charts and situations carefully to find what matters and what does not.",
          },
          {
            label: "Importance",
            body: "Helps make rational decisions instead of guesses — a skill respected in academics and the workplace.",
          },
          {
            label: "Career Relevance",
            body: "Core skill for analysts, researchers, engineers, consultants and managers.",
          },
        ],
      },
    ],
  },
  {
    id: "career-readiness",
    title: "Career Readiness",
    icon: Briefcase,
    tone: "sun",
    description:
      "Prepare for professional environments by understanding workplace behaviour and career preparation skills.",
    illustration: "🎓",
    subSkills: [
      {
        id: "resume",
        title: "Resume Writing",
        icon: ClipboardList,
        tone: "warm",
        blurb: "Tell your story on one page that recruiters actually read.",
        sections: [
          {
            label: "Short Description",
            body: "Putting your strengths, education, projects and experiences into a clean, well-organised one-page document.",
          },
          {
            label: "Importance",
            body: "Your resume is often the very first impression a recruiter forms about you.",
          },
          {
            label: "Career Relevance",
            body: "Required for internships, placements, scholarships and every professional opportunity.",
          },
        ],
      },
      {
        id: "interview",
        title: "Interview Skills",
        icon: Handshake,
        tone: "cool",
        blurb: "Walk into any interview with calm confidence.",
        sections: [
          {
            label: "Short Description",
            body: "How to introduce yourself, answer questions clearly, handle pressure and ask thoughtful questions back.",
          },
          {
            label: "Importance",
            body: "Even strong students lose offers because of weak interviewing — this skill changes outcomes directly.",
          },
          {
            label: "Career Relevance",
            body: "Needed for college admissions, internships, jobs and even scholarship interviews.",
          },
        ],
      },
      {
        id: "group-discussion",
        title: "Group Discussion",
        icon: Users,
        tone: "sun",
        blurb: "Share ideas in a group without dominating or staying silent.",
        sections: [
          {
            label: "Short Description",
            body: "Discussing a topic with others — listening, building on ideas and presenting your view politely.",
          },
          {
            label: "Importance",
            body: "Shows leadership, awareness and the ability to think on your feet in real time.",
          },
          {
            label: "Career Relevance",
            body: "Used as a selection round in MBA admissions, government jobs and many placement processes.",
          },
        ],
      },
      {
        id: "professional-behaviour",
        title: "Professional Behaviour",
        icon: Building2,
        tone: "warm",
        blurb: "Carry yourself with respect, punctuality and maturity.",
        sections: [
          {
            label: "Short Description",
            body: "Small everyday habits — being on time, dressing appropriately, communicating respectfully and meeting commitments.",
          },
          {
            label: "Importance",
            body: "Builds the kind of reputation that earns trust, mentorship and growth opportunities.",
          },
          {
            label: "Career Relevance",
            body: "Valued in every workplace — corporate, hospital, classroom, startup or government.",
          },
        ],
      },
      {
        id: "workplace-ethics",
        title: "Workplace Ethics",
        icon: ShieldCheck,
        tone: "cool",
        blurb: "Do the right thing — even when no one is watching.",
        sections: [
          {
            label: "Short Description",
            body: "Honesty, fairness, responsibility and respect for rules, people and the work itself.",
          },
          {
            label: "Importance",
            body: "Strong ethics protect your career long-term and create a healthy environment around you.",
          },
          {
            label: "Career Relevance",
            body: "Critical in finance, healthcare, public service, engineering and leadership roles.",
          },
        ],
      },
    ],
  },
];

// ---------------- View State ----------------

type View =
  | { kind: "categories" }
  | { kind: "subskills"; categoryId: string }
  | { kind: "detail"; categoryId: string; subId: string };

function toneBg(tone: Tone) {
  return tone === "warm" ? "bg-warm" : tone === "cool" ? "bg-cool" : "bg-sun";
}

function toneRing(tone: Tone) {
  return tone === "warm"
    ? "ring-[color:var(--coral)]/30"
    : tone === "cool"
      ? "ring-[color:var(--lilac)]/30"
      : "ring-[color:var(--peach)]/40";
}

// ---------------- Component ----------------

function SkillDevelopment() {
  const [view, setView] = useState<View>({ kind: "categories" });

  const currentCategory = useMemo(
    () =>
      view.kind !== "categories"
        ? CATEGORIES.find((c) => c.id === view.categoryId)
        : undefined,
    [view],
  );
  const currentSub = useMemo(
    () =>
      view.kind === "detail" && currentCategory
        ? currentCategory.subSkills.find((s) => s.id === view.subId)
        : undefined,
    [view, currentCategory],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <SiteNav />

      {/* floating decorative blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[color:var(--coral)]/25 blur-3xl animate-blob" />
        <div className="absolute top-40 -right-24 h-80 w-80 rounded-full bg-[color:var(--lilac)]/25 blur-3xl animate-blob" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[color:var(--peach)]/30 blur-3xl animate-blob" />
      </div>

      <main className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 sm:pt-32">
        <Breadcrumbs view={view} setView={setView} />

        {view.kind === "categories" && <HeroAndCategories onPick={(id) => setView({ kind: "subskills", categoryId: id })} />}

        {view.kind === "subskills" && currentCategory && (
          <SubSkillsView
            category={currentCategory}
            onBack={() => setView({ kind: "categories" })}
            onPick={(subId) =>
              setView({ kind: "detail", categoryId: currentCategory.id, subId })
            }
          />
        )}

        {view.kind === "detail" && currentCategory && currentSub && (
          <DetailView
            category={currentCategory}
            sub={currentSub}
            onBack={() => setView({ kind: "subskills", categoryId: currentCategory.id })}
          />
        )}
      </main>
    </div>
  );
}

// ---------------- Breadcrumbs ----------------

function Breadcrumbs({
  view,
  setView,
}: {
  view: View;
  setView: (v: View) => void;
}) {
  const cat =
    view.kind !== "categories"
      ? CATEGORIES.find((c) => c.id === view.categoryId)
      : undefined;
  const sub =
    view.kind === "detail" && cat
      ? cat.subSkills.find((s) => s.id === view.subId)
      : undefined;

  return (
    <nav
      className="mb-6 flex flex-wrap items-center gap-2 text-sm text-foreground/70"
      aria-label="Breadcrumb"
    >
      <button
        onClick={() => setView({ kind: "categories" })}
        className="rounded-full px-3 py-1 font-semibold hover:bg-secondary/70"
      >
        Skill Development
      </button>
      {cat && (
        <>
          <ChevronRight className="h-4 w-4" />
          <button
            onClick={() => setView({ kind: "subskills", categoryId: cat.id })}
            className="rounded-full px-3 py-1 font-semibold hover:bg-secondary/70"
          >
            {cat.title}
          </button>
        </>
      )}
      {sub && (
        <>
          <ChevronRight className="h-4 w-4" />
          <span className="rounded-full bg-secondary/70 px-3 py-1 font-semibold text-foreground">
            {sub.title}
          </span>
        </>
      )}
    </nav>
  );
}

// ---------------- Hero + Categories ----------------

function HeroAndCategories({ onPick }: { onPick: (id: string) => void }) {
  return (
    <>
      <section className="grid items-center gap-8 md:grid-cols-2">
        <Reveal>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground/70">
              <Sparkles className="h-3.5 w-3.5" /> Build the skills that matter
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Skill <span className="text-gradient">Development</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/75 sm:text-xl">
              “Choosing the right career is the first step. Developing the right skills is the
              journey to success.”
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-foreground/70">
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/60 px-3 py-1 font-semibold">
                <BookOpen className="h-4 w-4" /> Learn
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/60 px-3 py-1 font-semibold">
                <Lightbulb className="h-4 w-4" /> Practice
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary/60 px-3 py-1 font-semibold">
                <Rocket className="h-4 w-4" /> Grow
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-[2.5rem] bg-warm shadow-glow" />
            <div className="absolute inset-3 rounded-[2.25rem] glass-strong" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative grid grid-cols-3 gap-4 p-8">
                {[Code2, MessageCircle, HeartHandshake, Laptop, Brain, Briefcase].map(
                  (Icon, i) => (
                    <div
                      key={i}
                      className="grid h-20 w-20 place-items-center rounded-2xl bg-white/80 shadow-soft animate-float"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    >
                      <Icon className="h-9 w-9 text-foreground/80" strokeWidth={1.8} />
                    </div>
                  ),
                )}
              </div>
            </div>
            <Compass className="absolute -left-4 top-8 h-10 w-10 text-[color:var(--coral)] animate-float" />
            <Target className="absolute -right-3 bottom-10 h-10 w-10 text-[color:var(--lilac)] animate-float" />
            <GraduationCap className="absolute right-6 -top-5 h-10 w-10 text-[color:var(--peach)] animate-float" />
          </div>
        </Reveal>
      </section>

      <section className="mt-20">
        <Reveal>
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Explore Skill <span className="text-gradient">Categories</span>
            </h2>
            <p className="mt-2 text-foreground/70">
              Pick a category to dive into the specific skills inside it.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.id} delay={i * 80}>
              <button
                onClick={() => onPick(cat.id)}
                className={`group relative h-full w-full overflow-hidden rounded-3xl p-6 text-left shadow-soft ring-1 ${toneRing(
                  cat.tone,
                )} transition-all duration-300 hover:-translate-y-1 hover:shadow-glow`}
              >
                <div className={`absolute inset-0 -z-10 opacity-90 ${toneBg(cat.tone)}`} />
                <div className="absolute inset-0 -z-10 bg-white/55" />
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/40 blur-2xl" />
                <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-white/30 blur-2xl" />

                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/85 shadow-soft transition-transform duration-300 group-hover:scale-110">
                    <cat.icon className="h-7 w-7 text-foreground/80" strokeWidth={1.8} />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                  {cat.description}
                </p>

                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80">
                  Explore <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

// ---------------- Sub-skills view ----------------

function SubSkillsView({
  category,
  onBack,
  onPick,
}: {
  category: Category;
  onBack: () => void;
  onPick: (subId: string) => void;
}) {
  return (
    <section>
      <BackButton onClick={onBack} label="All categories" />

      <Reveal>
        <div
          className={`relative overflow-hidden rounded-3xl ${toneBg(
            category.tone,
          )} p-8 shadow-soft sm:p-10`}
        >
          <div className="absolute inset-0 bg-white/55" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/40 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 h-44 w-44 rounded-full bg-white/30 blur-3xl" />
          <div className="relative flex flex-wrap items-center gap-5">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/90 shadow-soft">
              <category.icon className="h-8 w-8 text-foreground/80" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                {category.title}
              </h2>
              <p className="mt-1 max-w-2xl text-foreground/75">{category.description}</p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {category.subSkills.map((s, i) => (
          <Reveal key={s.id} delay={i * 70}>
            <button
              onClick={() => onPick(s.id)}
              className={`group relative h-full w-full overflow-hidden rounded-2xl p-5 text-left shadow-soft ring-1 ${toneRing(
                s.tone,
              )} transition-all duration-300 hover:-translate-y-1 hover:shadow-glow`}
            >
              <div className={`absolute inset-0 -z-10 opacity-80 ${toneBg(s.tone)}`} />
              <div className="absolute inset-0 -z-10 bg-white/65" />
              <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/40 blur-2xl" />

              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/85 shadow-soft transition-transform duration-300 group-hover:scale-110">
                  <s.icon className="h-6 w-6 text-foreground/80" strokeWidth={1.8} />
                </div>
                <h3 className="font-display text-lg font-extrabold">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/75">{s.blurb}</p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/80">
                Learn more <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ---------------- Detail view ----------------

function DetailView({
  category,
  sub,
  onBack,
}: {
  category: Category;
  sub: SubSkill;
  onBack: () => void;
}) {
  return (
    <section>
      <BackButton onClick={onBack} label={`Back to ${category.title}`} />

      <Reveal>
        <div
          className={`relative overflow-hidden rounded-3xl ${toneBg(
            sub.tone,
          )} p-8 shadow-soft sm:p-10`}
        >
          <div className="absolute inset-0 bg-white/55" />
          <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/40 blur-3xl" />
          <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/30 blur-3xl" />
          <div className="relative flex flex-wrap items-center gap-5">
            <div className="grid h-20 w-20 place-items-center rounded-2xl bg-white/90 shadow-soft">
              <sub.icon className="h-10 w-10 text-foreground/80" strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold uppercase tracking-wider text-foreground/60">
                {category.title}
              </div>
              <h2 className="mt-1 font-display text-3xl font-extrabold sm:text-4xl">
                {sub.title}
              </h2>
              <p className="mt-1 max-w-2xl text-foreground/75">{sub.blurb}</p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {sub.sections.map((section, i) => (
          <Reveal key={section.label} delay={i * 80}>
            <div className="relative h-full overflow-hidden rounded-2xl glass-strong p-6 shadow-soft">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[color:var(--peach)]/30 blur-2xl" />
              <h3 className="font-display text-lg font-extrabold tracking-tight">
                {section.label}
              </h3>
              <div className="mt-3 text-foreground/80">
                {Array.isArray(section.body) ? (
                  <ul className="space-y-2">
                    {section.body.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--coral)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="leading-relaxed">{section.body}</p>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <ResourceCards categoryId={category.id} subId={sub.id} />
    </section>
  );
}

// ---------------- Resource cards (Learn From / Practice On) ----------------

const RESOURCES: Record<string, { learn: string[]; practice: string[] }> = {
  "programming:java": {
    learn: ["GeeksforGeeks", "W3Schools", "Oracle Documentation", "Programiz"],
    practice: ["HackerRank", "LeetCode", "CodeChef", "Codeforces"],
  },
  "programming:python": {
    learn: ["Python Official Documentation", "GeeksforGeeks", "Programiz", "W3Schools"],
    practice: ["HackerRank", "LeetCode", "CodeChef"],
  },
  "programming:c": {
    learn: ["GeeksforGeeks", "TutorialsPoint", "Programiz"],
    practice: ["HackerRank", "CodeChef", "LeetCode"],
  },
  "programming:*": {
    learn: ["GeeksforGeeks", "W3Schools", "Programiz", "TutorialsPoint"],
    practice: ["HackerRank", "LeetCode", "CodeChef", "Codeforces"],
  },
  "communication:*": {
    learn: ["British Council", "BBC Learning English", "Coursera", "Toastmasters"],
    practice: ["TED Talks", "Duolingo", "Toastmasters Practice"],
  },
  "soft-skills:*": {
    learn: ["Coursera", "LinkedIn Learning", "Alison", "edX"],
    practice: ["Team Activities", "Group Discussions", "Mock Interviews"],
  },
  "digital:*": {
    learn: ["Google Digital Garage", "Canva Design School", "Microsoft Learn", "HubSpot Academy"],
    practice: ["Canva", "Figma", "Google Workspace"],
  },
  "aptitude:*": {
    learn: ["IndiaBix", "GeeksforGeeks", "PrepInsta", "FreshersNow"],
    practice: ["IndiaBix Practice", "Testbook", "HackerRank Aptitude"],
  },
  "career-readiness:*": {
    learn: ["LinkedIn Learning", "Naukri Learning", "Coursera", "FutureLearn"],
    practice: ["LinkedIn", "Internshala", "Naukri", "Indeed"],
  },
};

function ResourceCards({ categoryId, subId }: { categoryId: string; subId: string }) {
  const res =
    RESOURCES[`${categoryId}:${subId}`] ?? RESOURCES[`${categoryId}:*`] ?? null;
  if (!res) return null;

  return (
    <div className="mt-6 grid gap-5 md:grid-cols-2">
      <Reveal>
        <div className="relative h-full overflow-hidden rounded-2xl glass-strong p-6 shadow-soft">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[color:var(--peach)]/40 blur-2xl" />
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/85 shadow-soft">
              <BookOpen className="h-5 w-5 text-foreground/80" strokeWidth={1.8} />
            </div>
            <h3 className="font-display text-lg font-extrabold tracking-tight">
              📚 Learn From
            </h3>
          </div>
          <ul className="mt-4 space-y-2 text-foreground/80">
            {res.learn.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--coral)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="relative h-full overflow-hidden rounded-2xl glass-strong p-6 shadow-soft">
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[color:var(--lilac)]/40 blur-2xl" />
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/85 shadow-soft">
              <Rocket className="h-5 w-5 text-foreground/80" strokeWidth={1.8} />
            </div>
            <h3 className="font-display text-lg font-extrabold tracking-tight">
              💻 Practice On
            </h3>
          </div>
          <ul className="mt-4 space-y-2 text-foreground/80">
            {res.practice.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--lilac)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}


// ---------------- Back button ----------------

function BackButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-foreground"
    >
      <ArrowLeft className="h-4 w-4" /> {label}
    </button>
  );
}
