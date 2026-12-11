import {
  ArrowRight,
  BookOpen,
  Brain,
  ChartNoAxesColumnIncreasing,
  FileText,
  Image as ImageIcon,
  Play,
  Sparkles,
} from "lucide-react";

const branches = [
  {
    label: "Study Notes",
    subtitle: "Organized information",
    Icon: FileText,
    position: "notes",
    color: "lavender",
    number: "01",
  },
  {
    label: "Explanations",
    subtitle: "Understand every idea",
    Icon: Play,
    position: "explanations",
    color: "cream",
    number: "02",
  },
  {
    label: "Visual Learning",
    subtitle: "Learn through visuals",
    Icon: ImageIcon,
    position: "visuals",
    color: "sage",
    number: "03",
  },
  {
    label: "Key Concepts",
    subtitle: "Connect important ideas",
    Icon: ChartNoAxesColumnIncreasing,
    position: "concepts",
    color: "blue",
    number: "04",
  },
  {
    label: "Practice",
    subtitle: "Reinforce what you learn",
    Icon: BookOpen,
    position: "practice",
    color: "peach",
    number: "05",
  },
];

function MindMapIllustration() {
  return (
    <div className="mindmap-stage">
      {/* Background decoration */}
      <div className="mindmap-glow" />
      <div className="mindmap-grid" />

      {/* Small label */}
      <div className="mindmap-label">
        <Sparkles size={14} />
        <span>ONE IDEA, MANY CONNECTIONS</span>
      </div>

      {/* Connection lines */}
      <svg
        className="mindmap-connections"
        viewBox="0 0 620 510"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="var(--map-line)" strokeWidth="2" strokeLinecap="round">
          <path d="M274 215 C220 215 246 118 177 118 L135 118" />
          <path d="M346 215 C405 215 374 105 449 105 L487 105" />
          <path d="M274 290 C220 290 246 385 177 385 L135 385" />
          <path d="M346 252 C410 252 408 252 485 252" />
          <path d="M346 298 C405 298 380 395 480 395" />
        </g>

        <g fill="var(--map-line)">
          <circle cx="274" cy="215" r="4" />
          <circle cx="346" cy="215" r="4" />
          <circle cx="274" cy="290" r="4" />
          <circle cx="346" cy="252" r="4" />
          <circle cx="346" cy="298" r="4" />
        </g>
      </svg>

      {/* Center topic */}
      <div className="mindmap-center">
        <div className="mindmap-center-icon">
          <Brain size={36} strokeWidth={1.7} />
        </div>

        <span className="mindmap-center-title">Human Biology</span>

        <span className="mindmap-center-subtitle">Main topic</span>
      </div>

      {/* Connected branches */}
      {branches.map(({ label, subtitle, Icon, position, color, number }) => (
        <div
          key={label}
          className={`mindmap-node node-${position} node-${color}`}
        >
          <div className="mindmap-node-icon">
            <Icon size={21} strokeWidth={1.8} />
          </div>

          <div className="mindmap-node-content">
            <span className="mindmap-node-title">{label}</span>
            <span className="mindmap-node-subtitle">{subtitle}</span>
          </div>

          <span className="mindmap-node-number">{number}</span>
        </div>
      ))}

      {/* Decorative sparkle */}
      <div className="mindmap-sparkle">
        <Sparkles size={22} />
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--background)]">
      <div className="mx-auto grid min-h-[660px] max-w-[1440px] items-center gap-8 px-6 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-20">
        {/* Hero Content */}
        <div className="relative z-10 max-w-[700px]">
          <p className="mb-7 text-xs font-extrabold uppercase tracking-[2.5px] text-[var(--primary)] sm:text-sm">
            AI-powered mind mapping for learning
          </p>

          <h1 className="max-w-[760px] text-[42px] font-extrabold leading-[1.13] tracking-[-2px] text-[var(--text-primary)] sm:text-[52px] lg:text-[64px]">
            Learn smarter with interactive mind maps
            <span className="text-[#83A98A]">.</span>
          </h1>

          <p className="mt-7 max-w-[590px] text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
            Turn topics into visual, connected ideas. Explore relationships,
            organize knowledge, and understand concepts more deeply with
            Mindspace.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="/signup"
              className="inline-flex min-h-[58px] items-center justify-center gap-3 rounded-xl bg-[var(--primary)] px-7 text-[15px] font-bold !text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[var(--primary-hover)]"
            >
              Create a mind map
              <ArrowRight size={19} />
            </a>

            <a
              href="#examples"
              className="inline-flex min-h-[58px] items-center justify-center rounded-xl border border-[var(--primary)] px-7 text-[15px] font-bold text-[var(--primary)] transition-all hover:bg-[var(--primary-soft)]"
            >
              Explore examples
            </a>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="relative flex items-center justify-center">
          <MindMapIllustration />
        </div>
      </div>
    </section>
  );
}
