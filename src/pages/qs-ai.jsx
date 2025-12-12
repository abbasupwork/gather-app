import React, { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Play,
  ArrowRight,
  Menu,
  X,
  Network,
  ClipboardCheck,
  BarChart,
  Bot,
  MapPin,
  Linkedin,
  Youtube,
  ShieldCheck,
  Award,
  CheckCircle,
  Server,
  FileText,
  Table,
  Clock,
  AlertCircle,
  Check,
  User,
  LayoutTemplate,
  Users,
  Gauge,
  Ruler,
  CalendarRange,
  Wand2,
  FileSpreadsheet,
  Code,
  Zap,
  Phone,
  FileDown,
  Copy,
  Plus,
  Activity,
  TrendingUp,
  PieChart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  RefreshCw,
  Search,
  Layers,
  Image as ImageIcon,
  Camera,
  Share2,
  TrendingDown,
  Shield,
  FileBox,
  AlertTriangle,
  Brain,
  CloudSun,
  Bell,
  GitBranch,
  HardHat,
  FilePlus,
  ClipboardList,
  BellRing,
} from "lucide-react";

// --- Styles & Global CSS ---
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Montserrat:wght@400;500;600;700&display=swap');


    :root {
      --color-navy-100: #a8b9d1;
      --color-navy-200: #384c6c;
      --color-navy-300: #31415b;
      --color-navy-400: #233042;
      --color-coral-100: #fce8e9;
      --color-coral-400: #e9646f;
      --color-coral-500: #d64d58;
      --color-yellow-400: #f8bb53;
      --color-yellow-500: #e0a845;
    }


    body { font-family: 'Inter', sans-serif; color: var(--color-navy-400); }
    h1, h2, h3, h4, h5, h6, .font-heading { font-family: 'Montserrat', sans-serif; letter-spacing: -0.02em; }
   
    .tech-glass {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid #f0f0f0;
    }


    .bg-noise {
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E");
    }


    .perspective-grid {
      background-size: 50px 50px;
      background-image: linear-gradient(to right, rgba(35, 48, 66, 0.05) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(35, 48, 66, 0.05) 1px, transparent 1px);
      transform: perspective(500px) rotateX(60deg);
      transform-origin: top center;
      opacity: 0.4;
    }


    @keyframes move-blob {
      0% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.9); }
      100% { transform: translate(0px, 0px) scale(1); }
    }
    .animate-blob { animation: move-blob 20s infinite alternate; }
    .animation-delay-2000 { animation-delay: 2s; }
    .animation-delay-4000 { animation-delay: 4s; }
   
    @keyframes pulse-slow {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.7; }
    }
    .animate-pulse-slow { animation: pulse-slow 3s infinite; }
   
    .animate-spin-slow { animation: spin 3s linear infinite; }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }


    @keyframes pulse-glow {
      0%, 100% { box-shadow: 0 0 20px rgba(233, 100, 111, 0.3); }
      50% { box-shadow: 0 0 40px rgba(233, 100, 111, 0.5); }
    }
    .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }


    /* Custom Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #a8b9d1; border-radius: 3px; }
  `}</style>
);

// --- Header Component ---
const Header = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const platformItems = [
    {
      name: "Plan",
      icon: Network,
      desc: "Programme & Budget",
      color: "text-navy-400",
    },
    {
      name: "Record",
      icon: ClipboardCheck,
      desc: "Site Capture",
      color: "text-coral-400",
    },
    {
      name: "Report",
      icon: BarChart,
      desc: "Productivity & CVR",
      color: "text-navy-400",
    },
    {
      name: "QS AI Agent",
      icon: Bot,
      desc: "Auto-CE Detection",
      color: "text-yellow-500",
    },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "tech-glass h-20 shadow-sm" : "bg-transparent h-24"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transition-transform duration-300 group-hover:scale-105"
            >
              <path
                d="M6 6H28C29.1046 6 30 6.89543 30 8V16H14V32H8C6.89543 32 6 31.1046 6 30V6Z"
                fill="#E9646F"
              />
              <path
                d="M18 18H30C31.1046 18 32 18.8954 32 20V30C32 31.1046 31.1046 32 30 32H18V18Z"
                fill="#F8BB53"
              />
            </svg>
            <span className="font-bold text-3xl tracking-tight text-[#233042]">
              Gather
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            <div
              className="relative group px-4 py-2"
              onMouseEnter={() => setIsPlatformOpen(true)}
              onMouseLeave={() => setIsPlatformOpen(false)}
            >
              <button className="flex items-center gap-1.5 text-sm font-medium text-[#233042] group-hover:text-[#e9646f] transition-colors">
                Platform{" "}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${
                    isPlatformOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 w-72 pt-4 transition-all duration-200 ${
                  isPlatformOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden p-2">
                  {platformItems.map((item) => (
                    <a
                      key={item.name}
                      href="#"
                      className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group/item"
                    >
                      <div
                        className={`w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center ${item.color} group-hover/item:bg-white group-hover/item:shadow-sm transition-all`}
                      >
                        <item.icon size={16} />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-[#233042]">
                          {item.name}
                        </div>
                        <div className="text-[10px] text-gray-400">
                          {item.desc}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-[#233042] transition-colors"
            >
              For Contractors
            </a>
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-[#233042] transition-colors"
            >
              For Clients
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#"
              className="text-sm font-medium text-[#233042] hover:text-[#e9646f] transition-colors"
            >
              Sign in
            </a>
            <a
              href="#"
              className="bg-[#233042] hover:bg-[#31415b] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Book Demo
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-[#233042] p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      {isMobileOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="p-4 space-y-2">
            <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Platform
            </div>
            {platformItems.map((item) => (
              <a
                key={item.name}
                href="#"
                className="flex items-center gap-3 px-4 py-3 text-sm text-[#233042] hover:bg-gray-50 rounded-xl"
              >
                <item.icon size={18} className={item.color} />
                {item.name}
              </a>
            ))}
            <div className="my-2 border-t border-gray-100"></div>
            <a
              href="#"
              className="block px-4 py-3 text-sm font-medium text-[#233042] hover:bg-gray-50 rounded-xl"
            >
              For Contractors
            </a>
            <a
              href="#"
              className="block px-4 py-3 text-sm font-medium text-[#233042] hover:bg-gray-50 rounded-xl"
            >
              For Clients
            </a>
            <div className="my-2 border-t border-gray-100"></div>
            <div className="p-2 space-y-2">
              <a
                href="#"
                className="block w-full text-center px-4 py-3 text-sm font-medium text-[#233042] border border-gray-200 rounded-xl hover:bg-gray-50"
              >
                Sign in
              </a>
              <a
                href="#"
                className="block w-full text-center px-4 py-3 text-sm font-medium text-white bg-[#233042] rounded-xl hover:bg-[#31415b]"
              >
                Book Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Hero Section ---
const Hero = () => (
  <section className="pt-32 pb-20 relative overflow-hidden bg-gray-50">
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-20">
      <div className="absolute top-[-10%] left-[20%] w-96 h-96 bg-[#e9646f] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-[-10%] right-[20%] w-96 h-96 bg-[#f8bb53] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute top-[20%] left-[40%] w-96 h-96 bg-[#384c6c] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
    </div>
    <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none flex justify-center">
      <div className="perspective-grid w-[150%] h-[150%] absolute -top-[20%]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-50"></div>
    </div>
    <div className="absolute inset-0 bg-noise opacity-50 pointer-events-none z-0"></div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm mb-8">
          <span className="text-xs font-medium text-gray-400 tracking-wide">
            Platform
          </span>
          <ChevronRight size={10} className="text-gray-300 mx-2" />
          <span className="text-xs font-medium text-[#e9646f] tracking-wide">
            QS AI Agent
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-medium text-[#233042] tracking-wide mb-8 leading-none md:leading-[0.95] drop-shadow-sm">
          Every event. Every clause.
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#e9646f] to-[#f8bb53] pb-2">
            Caught in time.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-normal">
          Site diaries hold the commercial truth of your project. QS AI Agent
          finds it before it's buried, giving all parties the evidence to
          resolve issues whilst they're still fresh.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <a
            href="#"
            className="group bg-[#e9646f] hover:bg-[#233042] text-white px-8 py-4 rounded font-medium text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 tracking-wide"
          >
            Book a Demo{" "}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#"
            className="bg-white/80 backdrop-blur-sm hover:bg-white text-[#233042] border border-gray-300 px-8 py-4 rounded font-medium text-base shadow-sm transition-all hover:border-[#384c6c] flex items-center justify-center tracking-wide gap-2 group"
          >
            <Play
              size={20}
              className="text-[#e9646f] group-hover:scale-110 transition-transform fill-[#e9646f]"
            />{" "}
            See How It Works
          </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-8">
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-[#233042] group cursor-pointer">
          <div className="aspect-video bg-gradient-to-br from-[#233042] to-[#31415b] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[#233042]/80"></div>

            {/* Play Button Overlay */}
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-[#e9646f] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 pulse-glow">
                <Play size={32} className="text-white fill-white ml-1" />
              </div>
              <span className="text-white font-medium tracking-wide">
                Watch: AI Agent in Action
              </span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#233042] to-transparent"></div>
          </div>
        </div>
        <p className="text-center text-gray-400 text-sm mt-4">
          See how the agent analyzes diaries in real-time
        </p>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
        <p className="text-center text-gray-400 text-sm mb-8">
          Trusted by commercial teams at
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {["Murphy", "Balfour Beatty", "Amey", "Costain", "Dyer & Butler"].map(
            (client) => (
              <div
                key={client}
                className="text-xl font-medium text-[#31415b] tracking-wide"
              >
                {client}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  </section>
);

// --- Problem Section ---
const Problem = () => (
  <section className="py-16 bg-[#233042] text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_white,_transparent_70%)] pointer-events-none opacity-10"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-medium mb-6 tracking-wide">
          When you rely on{" "}
          <span className="text-[#e9646f]">manual diary review.</span>
        </h2>
        <p className="text-[#a8b9d1] text-lg leading-relaxed font-normal">
          Industry analysis shows QSs only identify 60% of legitimate change
          events during manual reviews. The missing 40% represents massive
          revenue leakage that directly impacts project profitability.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-[#31415b] rounded-xl p-6 border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#e9646f] rounded-lg flex items-center justify-center text-white">
              <X size={20} />
            </div>
            <h3 className="font-medium text-white">Manual review reality</h3>
          </div>
          <ul className="space-y-3 text-sm text-[#a8b9d1]">
            {[
              "Junior staff miss subtle commercial implications in routine entries",
              "Deadline pressure leads to superficial analysis — diary pile grows taller",
              "Entries reviewed in isolation, missing cumulative patterns",
              "Notice periods expire before opportunities are discovered",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <AlertCircle
                  size={14}
                  className="text-[#e9646f] mt-1 flex-shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#31415b] rounded-xl p-6 border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white">
              <Check size={20} />
            </div>
            <h3 className="font-medium text-white">AI-powered analysis</h3>
          </div>
          <ul className="space-y-3 text-sm text-[#a8b9d1]">
            {[
              "Every entry analysed with partner-level commercial expertise",
              "Real-time processing — no backlog, no Sunday night dread",
              "Pattern recognition across weeks and months of records",
              "Proactive alerts before deadlines pass",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle
                  size={14}
                  className="text-green-400 mt-1 flex-shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="text-center mt-12">
        <p className="text-white text-lg font-medium bg-white/10 inline-block px-6 py-3 rounded-full border border-white/20 shadow-lg backdrop-blur-sm">
          QS AI Agent identifies 40% more change events than manual review.
        </p>
      </div>
    </div>
  </section>
);

// --- Testimonial 1 ---
const Testimonial1 = () => (
  <section className="py-12 bg-gray-50 border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 bg-[#e9646f]/10 rounded-full flex items-center justify-center text-[#e9646f] flex-shrink-0">
          <User size={32} />
        </div>
        <div>
          <blockquote className="text-xl text-[#233042] mb-4 leading-relaxed">
            "Gather has been an absolute game-changer. Now we can{" "}
            <strong>understand the true cost of works</strong> completed across
            project areas, as well as works undertaken by our subcontractors
            beyond the agreed scope."
          </blockquote>
          <div className="flex items-center gap-4">
            <div>
              <div className="font-medium text-[#233042]">Colin Tweed</div>
              <div className="text-sm text-gray-500">
                Commercial Manager, Costain
              </div>
            </div>
            <a
              href="#"
              className="text-[#e9646f] text-sm font-medium hover:underline ml-auto flex items-center gap-1"
            >
              Read case study <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Features Component ---
const AgentFeatures = () => {
  const getRolePills = (text) => {
    const roles = text.split(/(?:,\s*|\s+or\s+)/).filter(Boolean);
    return roles.map((role, i) => {
      let colorClass = "bg-gray-100 text-gray-600 border-gray-200";
      const r = role.toLowerCase();
      if (
        r.includes("qs") ||
        r.includes("commercial") ||
        r.includes("estimator")
      ) {
        colorClass =
          "bg-[#e9646f]/10 text-[#e9646f] border border-[#e9646f]/20";
      } else if (
        r.includes("project") ||
        r.includes("site") ||
        r.includes("manager")
      ) {
        colorClass =
          "bg-[#233042]/10 text-[#233042] border border-[#233042]/20";
      } else if (r.includes("h&s")) {
        colorClass = "bg-green-100 text-green-700 border border-green-200";
      }
      return (
        <span
          key={i}
          className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium border ${colorClass}`}
        >
          {role}
        </span>
      );
    });
  };

  const features = [
    {
      step: "01",
      title: "Compensation Event Detection",
      icon: AlertCircle,
      desc: "The AI reviews every diary entry against your contract terms, automatically identifying events that trigger compensation clauses. Late instructions, weather delays, access restrictions — nothing slips through.",
      why: "Junior staff see 'concrete delayed 2 hours — weather' and file it away. The AI recognises it's part of a cumulative disruption pattern triggering compensation clauses worth £50,000.",
      who: "Contracts supported: NEC3, NEC4, JCT, FIDIC",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Event Monitor</span>
            <span className="text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded font-medium animate-pulse">
              2 New
            </span>
          </div>
          <div className="space-y-3 flex-grow">
            <div className="p-3 bg-[#e9646f]/5 border border-[#e9646f]/30 rounded">
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-[#233042]">
                  Late Design Info
                </span>
                <span className="text-[#e9646f] font-bold">95% Match</span>
              </div>
              <p className="text-[10px] text-gray-600 mb-2">
                Shift #2847 notes "waiting on pile caps". Clause 60.1(5).
              </p>
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-gray-400">
                  Est. Impact: £45k
                </span>
                <button className="bg-[#e9646f] text-white px-2 py-1 rounded text-[9px]">
                  Draft Notice
                </button>
              </div>
            </div>
            <div className="p-3 bg-white border border-gray-200 rounded opacity-60">
              <div className="flex justify-between mb-1">
                <span className="font-semibold text-[#233042]">
                  Access Refused
                </span>
                <span className="text-[#f8bb53] font-bold">87% Match</span>
              </div>
              <p className="text-[10px] text-gray-600">
                Gate 4 locked at 07:00. 1hr stand-down.
              </p>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "02",
      title: "Early Warning System",
      icon: BellRing,
      desc: "Alerts teams to emerging issues whilst they're still manageable. The AI monitors notification deadlines, highlights risks before they become disputes, and flags opportunities before they're forgotten.",
      why: "Notice periods under NEC4 are strict. Miss a deadline and your entitlement disappears. The AI tracks every window and alerts you before it closes.",
      who: "Commercial Manager, QS",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Deadline Tracker</span>
            <span className="text-[10px] text-gray-400">Today</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#e9646f]/10 flex flex-col items-center justify-center text-[#e9646f]">
                <span className="text-[8px] font-bold">DEC</span>
                <span className="text-sm font-bold">12</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <span className="font-medium text-[#233042]">
                    EWN Deadline
                  </span>
                  <span className="text-[#e9646f] text-[9px] font-bold">
                    2 DAYS LEFT
                  </span>
                </div>
                <p className="text-[9px] text-gray-500">
                  Weather accumulation &gt; 1 in 10 yr event
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-[#f8bb53]/10 flex flex-col items-center justify-center text-[#f8bb53]">
                <span className="text-[8px] font-bold">DEC</span>
                <span className="text-sm font-bold">15</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <span className="font-medium text-[#233042]">
                    Quote Submission
                  </span>
                  <span className="text-[#f8bb53] text-[9px] font-bold">
                    5 DAYS LEFT
                  </span>
                </div>
                <p className="text-[9px] text-gray-500">
                  CE-041: Revised drainage alignment
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "03",
      title: "Pattern Recognition",
      icon: GitBranch,
      desc: "The AI connects dots that humans miss. Weather delays accumulating beyond contract thresholds. Productivity patterns indicating disruption. Plant breakdown sequences affecting programme.",
      why: "Reviewing entries in isolation misses the bigger story. The AI maintains perfect memory across your entire project history.",
      who: "What it finds: Cumulative delays, Disruption trends, Method changes",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Trend Analysis</span>
            <span className="text-[10px] bg-[#233042] text-white px-2 py-0.5 rounded">
              6 Weeks
            </span>
          </div>

          {/* Chart Area Mock */}
          <div className="flex-grow flex items-end justify-between gap-1 h-32 px-2 pb-2 border-b border-l border-gray-200 mb-2 relative">
            <div className="absolute top-1/2 left-0 right-0 border-t border-dashed border-[#e9646f] z-10"></div>
            <div className="absolute top-1/2 right-0 -mt-4 text-[8px] text-[#e9646f] bg-white px-1">
              Threshold
            </div>

            {[80, 82, 75, 60, 55, 45].map((h, i) => (
              <div key={i} className="w-full flex gap-0.5 items-end h-full">
                <div
                  className={`w-full rounded-t-sm ${
                    h < 60 ? "bg-[#e9646f]" : "bg-gray-300"
                  }`}
                  style={{ height: `${h}%` }}
                ></div>
              </div>
            ))}
          </div>

          <div className="mt-2 bg-red-50 border border-red-100 rounded p-2 text-[10px] text-red-600 flex items-start gap-2">
            <TrendingDown size={12} className="mt-0.5 flex-shrink-0" />
            <span>Productivity dropped 35% since access change in Zone B.</span>
          </div>
        </div>
      ),
    },
    {
      step: "04",
      title: "Contract Intelligence",
      icon: FileText,
      desc: "Deep understanding of NEC3, NEC4, JCT, and FIDIC contracts. The AI automatically maps site events to relevant clauses, identifies evaluation methods, and suggests documentation requirements.",
      why: "Most staff don't possess comprehensive contract expertise. The AI brings partner-level knowledge to every diary entry.",
      who: "Built-in expertise: Clause mapping, Evaluation methods, Notice requirements",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Clause Mapping</span>
            <span className="text-[10px] text-gray-400">NEC4 Opt C</span>
          </div>
          <div className="bg-gray-50 p-2 rounded mb-3 text-[10px] italic border-l-2 border-[#e9646f]">
            "Concrete pour delayed 4 hours due to late arrival of reinforcement
            drawings"
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-100 flex items-center justify-center">
                <Check size={10} className="text-green-600" />
              </div>
              <span className="text-[10px]">
                <strong className="text-[#233042]">60.1(5):</strong> PM
                instruction changing WI
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-100 flex items-center justify-center">
                <Check size={10} className="text-green-600" />
              </div>
              <span className="text-[10px]">
                <strong className="text-[#233042]">61.3:</strong> Notify within
                8 weeks
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-green-100 flex items-center justify-center">
                <Check size={10} className="text-green-600" />
              </div>
              <span className="text-[10px]">
                <strong className="text-[#233042]">63.1:</strong> Assess via
                Defined Cost
              </span>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "05",
      title: "Construction Methodology",
      icon: HardHat,
      desc: "The AI understands how construction actually works. When foundations are excavated in altered sequences, it recognises knock-on effects: revised crane positions, altered storage, disrupted follow-on trades.",
      why: "Generic AI doesn't understand that a delayed pile cap affects steel erection, which affects cladding, which affects fit-out. Ours does.",
      who: "Understands: Sequence dependencies, Resource impacts, Programme logic",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Impact Analysis</span>
            <span className="text-[10px] bg-[#f8bb53] text-white px-2 py-0.5 rounded">
              Cascade
            </span>
          </div>
          <div className="relative pl-4 space-y-4 border-l border-gray-200 ml-2">
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></div>
              <p className="text-[10px] font-bold text-[#233042]">
                Primary Event
              </p>
              <p className="text-[9px] text-gray-500">
                Piling Seq Change (Area C before B)
              </p>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-3 h-3 bg-[#e9646f] rounded-full border-2 border-white"></div>
              <p className="text-[10px] font-bold text-[#233042]">
                Knock-on 1: Crane Mob
              </p>
              <p className="text-[9px] text-gray-500">
                Requires demob/remob (£8.4k)
              </p>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-3 h-3 bg-[#f8bb53] rounded-full border-2 border-white"></div>
              <p className="text-[10px] font-bold text-[#233042]">
                Knock-on 2: Steel Erectors
              </p>
              <p className="text-[9px] text-gray-500">
                Stand down 2 days (£12.6k)
              </p>
            </div>
          </div>
          <div className="mt-auto pt-3 border-t border-gray-100 flex justify-between">
            <span className="font-medium text-[#233042]">Total Impact</span>
            <span className="font-bold text-[#e9646f]">£21,000</span>
          </div>
        </div>
      ),
    },
    {
      step: "06",
      title: "Actionable Outputs",
      icon: Zap,
      desc: "The AI doesn't just identify opportunities — it generates specific, actionable recommendations. Draft notices, flag EOT opportunities, suggest risk updates, recommend client discussions.",
      why: "Identification is only half the battle. The AI provides confidence-scored recommendations and clear action plans.",
      who: "Outputs: Draft notices, EOT applications, Risk updates",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Generated Actions</span>
            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold">
              READY
            </span>
          </div>
          <div className="space-y-2">
            <div className="p-3 bg-gray-50 rounded border border-gray-200">
              <div className="flex items-center gap-2 mb-2">
                <FilePlus size={12} className="text-[#e9646f]" />
                <span className="font-semibold text-[#233042]">
                  Draft CEN Generated
                </span>
              </div>
              <div className="text-[9px] text-gray-500 bg-white p-2 rounded border border-gray-100 mb-2">
                To: Project Manager
                <br />
                Re: Compensation Event — Late Design Info
                <br />
                We hereby notify a CE under Clause 60.1(5)...
              </div>
              <div className="flex gap-2">
                <button className="bg-[#e9646f] text-white px-3 py-1 rounded text-[9px] hover:bg-[#d64d58]">
                  Review & Send
                </button>
                <button className="bg-white border border-gray-300 text-gray-600 px-3 py-1 rounded text-[9px] hover:bg-gray-50">
                  Edit
                </button>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-medium text-[#233042] mb-6 tracking-wide">
            Six capabilities.{" "}
            <span className="text-[#e9646f]">One intelligent agent.</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto font-normal">
            Every capability connects to your structured site records. The AI
            reads every diary entry, understands your contract, and surfaces
            commercial opportunities automatically.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-16">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col lg:flex-row gap-8 items-start"
            >
              <div
                className={`lg:w-1/2 w-full order-2 ${
                  idx % 2 === 0 ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#233042] rounded-xl flex items-center justify-center text-white text-xl">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#e9646f] font-medium uppercase tracking-widest">
                      Capability {item.step}
                    </span>
                    <h3 className="text-xl font-medium text-[#233042]">
                      {item.title}
                    </h3>
                  </div>
                </div>
                <div className="mb-6 text-sm text-gray-500 space-y-3 leading-relaxed">
                  <p>{item.desc}</p>
                </div>

                <div className="space-y-4 border-t border-gray-100 pt-4">
                  <div>
                    <span className="text-xs font-medium text-[#233042] block mb-2">
                      Details:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {getRolePills(item.who)}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-medium text-[#233042] block mb-1">
                      Why it matters:
                    </span>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {item.why}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className={`lg:w-1/2 w-full order-1 ${
                  idx % 2 === 0 ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-500 h-full">
                  <div className="bg-[#233042] px-4 py-2 flex items-center justify-between">
                    <span className="text-white text-xs font-medium">
                      {item.title}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-[#a8b9d1] bg-[#31415b] px-2 py-0.5 rounded flex items-center gap-1">
                        <RefreshCw size={10} className="animate-spin-slow" />{" "}
                        Active
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex items-center justify-center min-h-[320px]">
                    <div className="w-full max-w-md transform transition-transform hover:scale-105 duration-300">
                      {item.visual}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Platform Flow ---
const SiteFlow = () => (
  <section className="py-16 bg-gray-50 border-b border-gray-200">
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-2xl font-medium text-[#233042] text-center mb-10 tracking-wide">
        Where QS AI Agent fits
      </h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-12">
        <div className="flex flex-col items-center p-4 rounded-xl bg-white border border-gray-200 w-40 shadow-sm">
          <Network size={32} className="text-[#233042] mb-2" />
          <span className="font-medium text-[#233042] text-sm">Plan</span>
          <span className="text-[10px] text-gray-400">Resource Planning</span>
        </div>
        <ArrowRight size={20} className="text-gray-300 hidden md:block" />
        <ArrowDownRight size={20} className="text-gray-300 md:hidden" />
        <div className="flex flex-col items-center p-4 rounded-xl bg-white border border-gray-200 w-40 shadow-sm">
          <ClipboardList size={32} className="text-[#233042] mb-2" />
          <span className="font-medium text-[#233042] text-sm">Record</span>
          <span className="text-[10px] text-gray-400">Site Diaries</span>
        </div>
        <ArrowRight size={20} className="text-gray-300 hidden md:block" />
        <ArrowDownRight size={20} className="text-gray-300 md:hidden" />
        <div className="flex flex-col items-center p-4 rounded-xl bg-white border border-gray-200 w-40 shadow-sm">
          <BarChart size={32} className="text-[#233042] mb-2" />
          <span className="font-medium text-[#233042] text-sm">Report</span>
          <span className="text-[10px] text-gray-400">Dashboards & PDFs</span>
        </div>
        <ArrowRight size={20} className="text-gray-300 hidden md:block" />
        <ArrowDownRight size={20} className="text-gray-300 md:hidden" />
        <div className="flex flex-col items-center p-4 rounded-xl bg-[#e9646f] border border-[#e9646f] w-40 shadow-lg relative">
          <div className="absolute -top-2 -right-2 bg-white text-[#e9646f] text-[8px] font-bold px-2 py-0.5 rounded-full border border-[#e9646f] shadow">
            YOU ARE HERE
          </div>
          <Bot size={32} className="text-white mb-2" />
          <span className="font-medium text-white text-sm">AI Agent</span>
          <span className="text-[10px] text-white/70">Auto-CE Detection</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="font-medium text-[#233042] mb-3 text-sm">
            What QS AI Agent calculates from your data
          </h3>
          <div className="grid md:grid-cols-4 gap-4 text-xs">
            <div className="text-center">
              <AlertCircle size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Compensation events</div>
            </div>
            <div className="text-center">
              <BellRing size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Early warnings</div>
            </div>
            <div className="text-center">
              <GitBranch size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Pattern analysis</div>
            </div>
            <div className="text-center">
              <FileText size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Draft notices</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- FAQ Section ---
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      q: "How does it integrate with our existing Gather setup?",
      a: "QS AI Agent activates with a simple toggle in your Gather settings. It immediately begins analysing your existing project data and starts monitoring new entries in real-time. No additional software installation, workflow changes, or data migration required.",
    },
    {
      q: "What if our project uses a bespoke contract?",
      a: "The AI agent can be trained on your specific contract terms within the first week of setup. Simply upload your project contract documents, and the system learns your bespoke clauses, risk allocation, and commercial mechanisms.",
    },
    {
      q: "How accurate are the AI recommendations?",
      a: "The AI agent achieves 95% accuracy in commercial event detection and provides confidence scores for each recommendation. It's designed to flag opportunities for your review, not replace QS judgment. Your commercial team always makes the final decisions.",
    },
    {
      q: "Will this replace our QS team?",
      a: "Absolutely not. The AI agent augments your team's capabilities. Junior QSs gain access to senior-level analysis and learn from AI recommendations. Senior QSs can focus on strategy, negotiations, and complex decision-making instead of routine record review.",
    },
    {
      q: "Can it analyse historical project data?",
      a: "Yes. The AI agent can analyse your complete Gather project history to identify patterns and missed opportunities. This often reveals valuable insights and may uncover commercial positions that can still be pursued.",
    },
    {
      q: "Is our data secure?",
      a: "Your data remains secure and private within your existing Gather environment. We're ISO 27001 certified and Cyber Essentials Plus accredited. The AI processes data within our secure infrastructure — nothing is shared externally.",
    },
    {
      q: "What's the ROI on QS AI Agent?",
      a: "Based on typical project profiles, a £50M project with 3% variation rate loses approximately £600K to undetected events. For a contractor running £200M annually, that's £4.8M in recoverable revenue. Most clients see positive ROI within the first month.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 border-b border-gray-200">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-medium text-[#233042] mb-4 tracking-wide">
            Common questions
          </h2>
        </div>
        <div className="space-y-3" id="faq-container">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-[#233042] text-sm">
                  {faq.q}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-gray-400 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`px-4 text-gray-500 text-sm overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === i ? "max-h-40 pb-4 pt-0" : "max-h-0"
                }`}
              >
                <div className="pb-4">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Final CTA ---
const FinalCTA = () => (
  <section className="py-24 px-4 bg-[#233042] text-white">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl md:text-5xl font-medium mb-6 tracking-wide">
        Ready to reclaim your evenings?
      </h2>
      <p className="text-[#a8b9d1] text-lg mb-10 font-normal max-w-2xl mx-auto">
        Book a demo and we'll walk through how QS AI Agent finds commercial
        opportunities in your actual project data. See compensation events,
        early warnings, and draft notices in real-time.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
        <a
          href="#"
          className="bg-[#e9646f] hover:bg-coral-300 text-white px-10 py-5 rounded font-medium text-lg shadow-xl transition-all tracking-wide transform hover:-translate-y-1"
        >
          Book a Demo
        </a>
        <a
          href="#"
          className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-10 py-5 rounded font-medium text-lg hover:bg-white/20 transition-all tracking-wide flex items-center justify-center gap-2"
        >
          <Play size={20} /> See How It Works
        </a>
      </div>
    </div>
  </section>
);

// --- Footer ---
const Footer = () => (
  <footer className="bg-[#233042] text-white py-12 border-t border-[#31415b]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-y-10 gap-x-8 mb-12">
        <div className="col-span-2 md:col-span-4 lg:col-span-3 space-y-5">
          <div className="flex items-center gap-2">
            <svg
              width="32"
              height="32"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 6H28C29.1046 6 30 6.89543 30 8V16H14V32H8C6.89543 32 6 31.1046 6 30V6Z"
                fill="#E9646F"
              />
              <path
                d="M18 18H30C31.1046 18 32 18.8954 32 20V30C32 31.1046 31.1046 32 30 32H18V18Z"
                fill="#F8BB53"
              />
            </svg>
            <span className="font-bold text-xl tracking-tight text-white">
              Gather
            </span>
          </div>
          <div className="text-[#a8b9d1] text-xs space-y-3">
            <div className="flex items-start gap-2">
              <MapPin
                size={14}
                className="mt-0.5 text-[#e9646f] flex-shrink-0"
              />
              <address className="not-italic leading-relaxed">
                1 Silk Street
                <br />
                Manchester, M4 6LZ
                <br />
                United Kingdom
              </address>
            </div>
          </div>
          <div className="flex gap-3 pt-1">
            <a
              href="#"
              className="w-8 h-8 bg-[#31415b] rounded-lg flex items-center justify-center text-white hover:bg-[#0077b5] transition-all hover:-translate-y-1 shadow-md"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="#"
              className="w-8 h-8 bg-[#31415b] rounded-lg flex items-center justify-center text-white hover:bg-[#ff0000] transition-all hover:-translate-y-1 shadow-md"
            >
              <Youtube size={16} />
            </a>
          </div>
        </div>
        <div className="col-span-1 md:col-span-1 lg:col-span-2">
          <h3 className="footer-heading text-xs font-semibold text-[#f8bb53] uppercase tracking-wider mb-3">
            Platform
          </h3>
          <ul className="space-y-2 text-xs text-[#a8b9d1]">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Plan
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Record
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Report
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                QS AI Agent
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-1 md:col-span-1 lg:col-span-2">
          <h3 className="footer-heading text-xs font-semibold text-[#e9646f] uppercase tracking-wider mb-3">
            Functions
          </h3>
          <ul className="space-y-2 text-xs text-[#a8b9d1]">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                For Contractors
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                For Clients
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Customer Stories
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-2 md:col-span-2 lg:col-span-2">
          <h3 className="footer-heading text-xs font-semibold text-white uppercase tracking-wider mb-3">
            Resources
          </h3>
          <ul className="space-y-2 text-xs text-[#a8b9d1] grid grid-cols-2 md:grid-cols-1 gap-2 md:gap-0">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Webinars & Blogs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Contact Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:text-white transition-colors flex items-center gap-1.5 group"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
                </span>
                Platform Status
              </a>
            </li>
          </ul>
        </div>
        <div className="col-span-2 md:col-span-4 lg:col-span-3 flex flex-col justify-start items-start lg:items-end">
          <div className="bg-[#31415b]/30 rounded-xl p-4 border border-[#31415b] w-full lg:w-auto">
            <span className="text-[10px] text-[#a8b9d1] uppercase tracking-widest font-semibold mb-3 block text-center lg:text-right">
              Accreditations
            </span>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded bg-[#233042]/80 border border-[#a8b9d1]/10">
                <ShieldCheck className="text-white flex-shrink-0" size={14} />
                <span className="text-[9px] font-bold text-white">
                  ISO 27001
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded bg-[#233042]/80 border border-[#a8b9d1]/10">
                <Award className="text-white flex-shrink-0" size={14} />
                <span className="text-[9px] font-bold text-white">
                  ISO 9001
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded bg-[#233042]/80 border border-[#a8b9d1]/10">
                <CheckCircle className="text-white flex-shrink-0" size={14} />
                <span className="text-[9px] font-bold text-white">
                  Cyber Essentials
                </span>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1.5 rounded bg-[#233042]/80 border border-[#a8b9d1]/10">
                <Server className="text-white flex-shrink-0" size={14} />
                <span className="text-[9px] font-bold text-white">G-Cloud</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[#31415b] pt-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="text-[10px] text-[#a8b9d1] space-y-1 font-light">
          <p>
            Gather Insights Limited is a limited company registered in England &
            Wales. Registered number: 10215108.
          </p>
          <p>Copyright © Gather Insights Limited 2026</p>
        </div>
        <div className="flex gap-6 text-[10px] font-medium text-white">
          <a
            href="#"
            className="hover:text-[#e9646f] transition-colors underline-offset-4 hover:underline"
          >
            Quality Policy
          </a>
          <a
            href="#"
            className="hover:text-[#e9646f] transition-colors underline-offset-4 hover:underline"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans text-[#233042] antialiased overflow-x-hidden bg-gray-100 selection:bg-[#e9646f]/30 selection:text-[#233042]">
      <CustomStyles />
      <Header />
      <Hero />
      <Problem />
      <Testimonial1 />
      <AgentFeatures />
      <SiteFlow />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
