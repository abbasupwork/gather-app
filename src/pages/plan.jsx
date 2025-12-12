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
  Folder,
  FolderOpen,
  Box,
  CheckCircle2,
  HardHat,
  Hammer,
  Compass,
  Truck,
  Info,
  Calendar,
  Rocket,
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
            Plan
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-medium text-[#233042] tracking-wide mb-8 leading-none md:leading-[0.95] drop-shadow-sm">
          Your site teams record.
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#e9646f] to-[#f8bb53] pb-2">
            Not configure.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-normal">
          Define your WBS, link your cost codes, prepopulate shifts. Site teams
          focus on actuals, not admin.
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
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-white">
          <div className="bg-[#233042] px-4 py-3 flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#e9646f]"></div>
              <div className="w-3 h-3 rounded-full bg-[#f8bb53]"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="flex-1 text-center">
              <span className="text-white/60 text-xs font-mono">
                Project Setup — HS2 Euston Approaches
              </span>
            </div>
          </div>
          <div className="p-12 bg-gray-50 min-h-[300px] flex items-center justify-center border-b border-gray-100">
            {/* Abstract Representation of Planning Interface */}
            <div className="w-full max-w-3xl space-y-4 opacity-50 blur-[1px]">
              <div className="flex gap-4">
                <div className="w-1/4 h-64 bg-white rounded-lg border border-gray-200"></div>
                <div className="w-3/4 space-y-4">
                  <div className="h-32 bg-white rounded-lg border border-gray-200"></div>
                  <div className="h-32 bg-white rounded-lg border border-gray-200"></div>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center bg-white/90 backdrop-blur px-8 py-6 rounded-2xl shadow-xl border border-gray-200">
                <LayoutTemplate
                  size={48}
                  className="text-[#e9646f] mx-auto mb-4"
                />
                <p className="text-sm font-medium text-[#233042]">
                  Interactive Planner Interface
                </p>
              </div>
            </div>
          </div>
        </div>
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
          When site teams configure,{" "}
          <span className="text-[#e9646f]">data suffers.</span>
        </h2>
        <p className="text-[#a8b9d1] text-lg leading-relaxed font-normal">
          Supervisors aren't the right people to decide which cost code to use,
          or how to categorise a delay. When they have to figure it out on the
          fly, you get inconsistent data that doesn't match your tender.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-[#31415b] rounded-xl p-6 border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#e9646f] rounded-lg flex items-center justify-center text-white">
              <X size={20} />
            </div>
            <h3 className="font-medium text-white">When structure is wrong</h3>
          </div>
          <ul className="space-y-3 text-sm text-[#a8b9d1]">
            {[
              "Supervisors guess at cost codes — records don't match your tender",
              "Everyone codes things differently — reports are unusable",
              "Too many options — people skip fields or pick wrong ones",
              "No prepopulation — time wasted on admin instead of actuals",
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
            <h3 className="font-medium text-white">When structure is right</h3>
          </div>
          <ul className="space-y-3 text-sm text-[#a8b9d1]">
            {[
              "Shifts are prepopulated — supervisors confirm and adjust",
              "Cost codes already assigned — data flows to the right place",
              "Consistent framework — reports group cleanly",
              "Site teams focus on what happened, not how to categorise it",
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
          Plan is where you get the structure right. Once. So site teams can
          just record.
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
            "We prepopulate everything for site. The guys just confirm and
            adjust.{" "}
            <strong>That's why the data quality is so much better</strong> —
            they're not guessing, they're recording against a structure that's
            already set up."
          </blockquote>
          <div className="flex items-center gap-4">
            <div>
              <div className="font-medium text-[#233042]">James Morrison</div>
              <div className="text-sm text-gray-500">
                Construction Manager, Murphy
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

// --- Plan Features Component ---
const PlanFeatures = () => {
  const getRolePills = (text) => {
    // Split text using a simple regex to separate roles if multiple exist (e.g. "QS or Planner")
    // Note: The data below uses single strings, but this handles multiple if they appear.
    const roles = text.split(/(?:,\s*|\s+or\s+)/).filter(Boolean);

    return roles.map((role, i) => {
      let colorClass = "bg-gray-100 text-gray-600 border-gray-200"; // Default fallback
      const r = role.toLowerCase();

      // Assign colors based on role type
      if (
        r.includes("qs") ||
        r.includes("commercial") ||
        r.includes("estimator")
      ) {
        colorClass =
          "bg-[#e9646f]/10 text-[#e9646f] border border-[#e9646f]/20"; // Coral for QS/Commercial
      } else if (
        r.includes("planner") ||
        r.includes("site") ||
        r.includes("foreman")
      ) {
        colorClass =
          "bg-[#233042]/10 text-[#233042] border border-[#233042]/20"; // Navy for Ops/Planner
      } else if (r.includes("gather")) {
        colorClass = "bg-green-100 text-green-700 border border-green-200"; // Green for Support
      }

      return (
        <span
          key={i}
          className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium ${colorClass}`}
        >
          {role}
        </span>
      );
    });
  };

  const features = [
    {
      step: "01",
      title: "WBS & Activity Setup",
      icon: Network,
      desc: "Define your Work Breakdown Structure, activities, and planned quantities. Import directly from P6, Asta Powerproject, or your Excel tender build-up.",
      why: "When site records against a consistent WBS, your reports group automatically. Resource allocation by cost code, progress by WBS element.",
      who: "QS, Planner, or Gather Support",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-3 font-mono text-xs h-full">
          <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-100">
            <span className="font-bold text-[#233042]">
              Work Breakdown Structure
            </span>
            <div className="flex gap-1">
              <button className="bg-[#e9646f] text-white px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                <Wand2 size={10} /> Prepop
              </button>
              <button className="bg-white border border-gray-200 text-gray-500 px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                <FileSpreadsheet size={10} /> Excel
              </button>
              <button className="bg-white border border-gray-200 text-gray-500 px-2 py-0.5 rounded text-[10px] flex items-center gap-1">
                <Calendar size={10} /> P6
              </button>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
              <Folder size={12} className="text-[#233042]" />
              <span className="text-[#233042] font-medium">
                1.0 HS2 Euston Approaches
              </span>
              <span className="text-[10px] text-gray-400 ml-auto">12 acts</span>
            </div>
            <div className="ml-2 space-y-1">
              <div className="flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded cursor-pointer">
                <ChevronDown size={10} className="text-gray-400" />
                <FolderOpen size={12} className="text-[#f8bb53]" />
                <span className="text-[#233042]">1.2 Substructure</span>
              </div>
              <div className="ml-4 space-y-1">
                <div className="flex items-center justify-between p-1.5 bg-[#e9646f]/5 border border-[#e9646f]/20 rounded">
                  <div className="flex items-center gap-2">
                    <Box size={10} className="text-[#e9646f]" />
                    <span className="text-[#233042]">1.2.1 Excavation</span>
                  </div>
                  <span className="text-[#e9646f] text-[10px]">1,250 m³</span>
                </div>
                <div className="flex items-center justify-between p-1.5 hover:bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <Box size={10} className="text-gray-400" />
                    <span className="text-[#233042]">1.2.2 Piling</span>
                  </div>
                  <span className="text-gray-400 text-[10px]">48 nr</span>
                </div>
                <div className="flex items-center justify-between p-1.5 hover:bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <Box size={10} className="text-gray-400" />
                    <span className="text-[#233042]">1.2.3 Blinding</span>
                  </div>
                  <span className="text-gray-400 text-[10px]">320 m²</span>
                </div>
              </div>
              <div className="flex items-center gap-2 p-1.5 hover:bg-gray-50 rounded cursor-pointer mt-1">
                <ChevronRight size={10} className="text-gray-400" />
                <Folder size={12} className="text-[#f8bb53]" />
                <span className="text-[#233042]">1.3 Superstructure</span>
              </div>
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-gray-100 flex justify-between text-[9px] text-gray-400">
            <span className="flex items-center gap-1">
              <CheckCircle2 size={10} className="text-green-500" /> 12
              activities imported
            </span>
            <span>Last updated: 2 mins ago</span>
          </div>
        </div>
      ),
    },
    {
      step: "02",
      title: "Resource Library",
      icon: Users,
      desc: "Define the resources your project uses: trades, gangs, plant, and materials. Set all-in cost rates for each resource.",
      why: "Supervisors don't type 'groundworker' 50 different ways. They pick from a list. Your reports group cleanly, and cost flows through automatically.",
      who: "QS or Commercial Manager",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-3 font-mono text-xs h-full">
          <div className="flex gap-1 mb-3 bg-gray-100 p-1 rounded">
            <span className="bg-white text-[#233042] px-3 py-1 rounded shadow-sm text-[10px] font-medium">
              Trades
            </span>
            <span className="text-gray-500 px-3 py-1 text-[10px]">Gangs</span>
            <span className="text-gray-500 px-3 py-1 text-[10px]">Plant</span>
            <span className="text-gray-500 px-3 py-1 text-[10px]">Mat</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#31415b]/10 rounded-full flex items-center justify-center text-[#233042]">
                  <HardHat size={14} />
                </div>
                <div>
                  <div className="font-medium text-[#233042]">Groundworker</div>
                  <div className="text-[9px] text-gray-400">
                    General operative
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-[#233042]">£25.00/hr</div>
                <div className="text-[9px] text-gray-400">All-in rate</div>
              </div>
            </div>
            <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#e9646f]/10 rounded-full flex items-center justify-center text-[#e9646f]">
                  <Hammer size={14} />
                </div>
                <div>
                  <div className="font-medium text-[#233042]">Steel Fixer</div>
                  <div className="text-[9px] text-gray-400">Reinforcement</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-[#233042]">£32.00/hr</div>
                <div className="text-[9px] text-gray-400">All-in rate</div>
              </div>
            </div>
            <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#f8bb53]/10 rounded-full flex items-center justify-center text-[#f8bb53]">
                  <Compass size={14} />
                </div>
                <div>
                  <div className="font-medium text-[#233042]">Carpenter</div>
                  <div className="text-[9px] text-gray-400">Formwork</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-[#233042]">£30.00/hr</div>
                <div className="text-[9px] text-gray-400">All-in rate</div>
              </div>
            </div>
            <div className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Truck size={14} />
                </div>
                <div>
                  <div className="font-medium text-[#233042]">Machine Op</div>
                  <div className="text-[9px] text-gray-400">360° excavator</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-[#233042]">£28.00/hr</div>
                <div className="text-[9px] text-gray-400">All-in rate</div>
              </div>
            </div>
          </div>
          <button className="w-full mt-3 bg-gray-50 hover:bg-gray-100 text-gray-500 text-[10px] py-2 rounded flex items-center justify-center gap-1 border border-gray-200 border-dashed">
            <Plus size={10} /> Add Trade
          </button>
        </div>
      ),
    },
    {
      step: "03",
      title: "Productivity Baselines",
      icon: Gauge,
      desc: "Enter the productivity rates you assumed in your tender. Gather compares actual performance against these targets.",
      why: "If you priced excavation at 2.5 m³/hour and you're actually achieving 2.1 m³/hour, you're losing money. Gather shows you this variance in real time.",
      who: "QS or Estimator",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-3 font-mono text-xs h-full">
          <div className="flex gap-2 mb-3">
            <button className="bg-white border-2 border-[#e9646f] text-[#e9646f] px-3 py-1.5 rounded text-[10px] flex items-center gap-1 font-medium">
              <CheckCircle2 size={10} /> Tender Rates
            </button>
            <button className="bg-white border border-gray-200 text-gray-500 px-3 py-1.5 rounded text-[10px]">
              Budget Rates
            </button>
            <button className="bg-white border border-gray-200 text-gray-500 px-3 py-1.5 rounded text-[10px]">
              Benchmarks
            </button>
          </div>
          <div className="bg-white rounded border border-gray-200 overflow-hidden">
            <table className="w-full text-[10px]">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="p-2 text-left font-medium">Activity</th>
                  <th className="p-2 text-right font-medium">Unit</th>
                  <th className="p-2 text-right font-medium">Rate</th>
                  <th className="p-2 text-right font-medium">Gang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-2 text-[#233042]">1.2.1 Excavation</td>
                  <td className="p-2 text-right text-gray-400">m³</td>
                  <td className="p-2 text-right font-medium text-[#233042]">
                    2.5/hr
                  </td>
                  <td className="p-2 text-right text-gray-400">4+1</td>
                </tr>
                <tr>
                  <td className="p-2 text-[#233042]">1.2.2 Piling</td>
                  <td className="p-2 text-right text-gray-400">nr</td>
                  <td className="p-2 text-right font-medium text-[#233042]">
                    0.8/hr
                  </td>
                  <td className="p-2 text-right text-gray-400">Rig+2</td>
                </tr>
                <tr>
                  <td className="p-2 text-[#233042]">1.2.3 Blinding</td>
                  <td className="p-2 text-right text-gray-400">m²</td>
                  <td className="p-2 text-right font-medium text-[#233042]">
                    12/hr
                  </td>
                  <td className="p-2 text-right text-gray-400">3</td>
                </tr>
                <tr>
                  <td className="p-2 text-[#233042]">1.2.4 Formwork</td>
                  <td className="p-2 text-right text-gray-400">m²</td>
                  <td className="p-2 text-right font-medium text-[#233042]">
                    0.5/hr
                  </td>
                  <td className="p-2 text-right text-gray-400">2</td>
                </tr>
                <tr>
                  <td className="p-2 text-[#233042]">1.2.5 Rebar</td>
                  <td className="p-2 text-right text-gray-400">t</td>
                  <td className="p-2 text-right font-medium text-[#233042]">
                    0.04/hr
                  </td>
                  <td className="p-2 text-right text-gray-400">4</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-3 bg-[#e9646f]/5 border border-[#e9646f]/20 rounded p-2 text-[9px] text-[#e9646f] flex items-start gap-1">
            <Info size={10} className="mt-0.5 flex-shrink-0" />
            <span>
              These rates will be used to calculate productivity variance in
              reports.
            </span>
          </div>
        </div>
      ),
    },
    {
      step: "04",
      title: "Standard Method of Measurement",
      icon: Ruler,
      desc: "Select your measurement standard (CESMM4, NRM2, etc.) and Gather pre-populates the correct units and rules.",
      why: "When site records in m³ and your bill is in m³, reconciliation is straightforward. No more converting units or arguing about measurement rules.",
      who: "QS or Gather Support",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full">
          <div className="mb-4">
            <label className="text-[10px] text-gray-500 mb-1 block">
              Measurement standard
            </label>
            <div className="bg-white border border-gray-200 rounded px-3 py-2 flex items-center justify-between">
              <span className="text-xs font-medium text-[#233042]">
                CESMM4 (Civil Engineering)
              </span>
              <ChevronDown size={12} className="text-gray-400" />
            </div>
          </div>
          <div className="mb-4">
            <div className="text-[10px] text-gray-500 mb-2">
              Available standards:
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#e9646f]/10 text-[#e9646f] border border-[#e9646f]/20 text-[10px] px-2 py-1 rounded">
                CESMM4
              </span>
              <span className="bg-white text-gray-500 border border-gray-200 text-[10px] px-2 py-1 rounded">
                NRM2
              </span>
              <span className="bg-white text-gray-500 border border-gray-200 text-[10px] px-2 py-1 rounded">
                ARM4
              </span>
              <span className="bg-white text-gray-500 border border-gray-200 text-[10px] px-2 py-1 rounded">
                MMHW
              </span>
              <span className="bg-white text-gray-500 border border-gray-200 text-[10px] px-2 py-1 rounded">
                Custom
              </span>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="text-[10px] text-gray-500 mb-2">
              CESMM4 Units for Earthworks:
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-[#233042]">
                  E424 — Excavation to reduce levels
                </span>
                <span className="text-gray-400">m³</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-[#233042]">
                  E425 — Excavation foundations
                </span>
                <span className="text-gray-400">m³</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-[#233042]">
                  E532 — Filling to structures
                </span>
                <span className="text-gray-400">m³</span>
              </div>
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-[#233042]">
                  E611 — Landscaping topsoil
                </span>
                <span className="text-gray-400">m²</span>
              </div>
            </div>
          </div>
          <div className="mt-3 text-[10px] text-gray-400 flex items-center gap-1">
            <CheckCircle2 size={10} className="text-[#e9646f]" />
            <span>Units pre-populated based on measurement standard</span>
          </div>
        </div>
      ),
    },
    {
      step: "05",
      title: "Locations & Zones",
      icon: MapPin,
      desc: "Define the physical areas of your site. Supervisors tag records to locations, so you can report by zone spatially.",
      why: "When a delay happens in Zone B, you can see exactly which activities were affected. Location data makes delay analysis precise.",
      who: "Site Manager or Planner",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-3 h-full">
          <div className="h-28 bg-gray-100 rounded mb-4 relative overflow-hidden">
            <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 opacity-10">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="border border-gray-400"></div>
              ))}
            </div>
            <div className="absolute top-3 left-4 bg-[#e9646f] text-white text-[9px] px-2 py-0.5 rounded shadow-sm">
              Zone A
            </div>
            <div className="absolute top-3 right-4 bg-[#233042] text-white text-[9px] px-2 py-0.5 rounded shadow-sm">
              Zone B
            </div>
            <div className="absolute bottom-3 left-6 bg-[#f8bb53] text-white text-[9px] px-2 py-0.5 rounded shadow-sm">
              Zone C
            </div>
            <div className="absolute bottom-3 right-6 bg-[#31415b] text-white text-[9px] px-2 py-0.5 rounded shadow-sm">
              Zone D
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-[#e9646f] rounded"></div>
                <span className="text-xs text-[#233042] font-medium">
                  Zone A — Platform Area
                </span>
              </div>
              <span className="text-[10px] text-gray-400">8 activities</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-[#233042] rounded"></div>
                <span className="text-xs text-[#233042] font-medium">
                  Zone B — Station Building
                </span>
              </div>
              <span className="text-[10px] text-gray-400">12 activities</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-[#f8bb53] rounded"></div>
                <span className="text-xs text-[#233042] font-medium">
                  Zone C — Track Approaches
                </span>
              </div>
              <span className="text-[10px] text-gray-400">6 activities</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-white border border-gray-200 rounded">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 bg-[#31415b] rounded"></div>
                <span className="text-xs text-[#233042] font-medium">
                  Zone D — Services Corridor
                </span>
              </div>
              <span className="text-[10px] text-gray-400">4 activities</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "06",
      title: "Shift Planning",
      icon: CalendarRange,
      desc: "Assign gangs to activities for the week ahead. When supervisors open the app, their planned work is pre-populated.",
      why: "When supervisors know what they're recording against before the shift starts, data quality improves dramatically.",
      who: "Site Manager or General Foreman",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-3 h-full">
          <div className="flex justify-between items-center mb-4">
            <button className="text-gray-400 hover:text-[#233042]">
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs font-medium text-[#233042]">
              Week of 25 Nov 2025
            </span>
            <button className="text-gray-400 hover:text-[#233042]">
              <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex gap-2 mb-4">
            <button className="bg-[#e9646f] text-white px-2 py-1 rounded text-[10px] flex items-center gap-1">
              <Copy size={10} /> Copy Last Week
            </button>
            <button className="bg-white border border-gray-200 text-gray-500 px-2 py-1 rounded text-[10px] flex items-center gap-1">
              <Wand2 size={10} /> Auto-fill
            </button>
          </div>
          <div className="bg-white rounded border border-gray-200 overflow-hidden mb-3">
            <div className="grid grid-cols-6 text-[10px] border-b border-gray-200">
              <div className="p-2 bg-gray-50 font-medium text-[#233042] border-r border-gray-200">
                Gang
              </div>
              <div className="p-2 bg-gray-50 font-medium text-[#233042] text-center border-r border-gray-200">
                Mon
              </div>
              <div className="p-2 bg-gray-50 font-medium text-[#233042] text-center border-r border-gray-200">
                Tue
              </div>
              <div className="p-2 bg-gray-50 font-medium text-[#233042] text-center border-r border-gray-200">
                Wed
              </div>
              <div className="p-2 bg-gray-50 font-medium text-[#233042] text-center border-r border-gray-200">
                Thu
              </div>
              <div className="p-2 bg-gray-50 font-medium text-[#233042] text-center">
                Fri
              </div>
            </div>
            <div className="grid grid-cols-6 text-[9px] border-b border-gray-100 items-center">
              <div className="p-2 text-[#233042] font-medium border-r border-gray-200 truncate">
                Excavation A
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#e9646f]/10 text-[#e9646f] rounded py-0.5">
                  1.2.1
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#e9646f]/10 text-[#e9646f] rounded py-0.5">
                  1.2.1
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#e9646f]/10 text-[#e9646f] rounded py-0.5">
                  1.2.1
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#e9646f]/10 text-[#e9646f] rounded py-0.5">
                  1.2.1
                </div>
              </div>
              <div className="p-1 text-center">
                <div className="bg-[#e9646f]/10 text-[#e9646f] rounded py-0.5">
                  1.2.1
                </div>
              </div>
            </div>
            <div className="grid grid-cols-6 text-[9px] border-b border-gray-100 items-center">
              <div className="p-2 text-[#233042] font-medium border-r border-gray-200 truncate">
                Steel Gang B
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#233042]/10 text-[#233042] rounded py-0.5">
                  1.2.5
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#233042]/10 text-[#233042] rounded py-0.5">
                  1.2.5
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#f8bb53]/20 text-[#f8bb53] rounded py-0.5">
                  1.3.1
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#f8bb53]/20 text-[#f8bb53] rounded py-0.5">
                  1.3.1
                </div>
              </div>
              <div className="p-1 text-center">
                <div className="bg-[#f8bb53]/20 text-[#f8bb53] rounded py-0.5">
                  1.3.1
                </div>
              </div>
            </div>
            <div className="grid grid-cols-6 text-[9px] items-center">
              <div className="p-2 text-[#233042] font-medium border-r border-gray-200 truncate">
                Formwork C
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#233042]/10 text-[#233042] rounded py-0.5">
                  1.2.4
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#233042]/10 text-[#233042] rounded py-0.5">
                  1.2.4
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <div className="bg-[#233042]/10 text-[#233042] rounded py-0.5">
                  1.2.4
                </div>
              </div>
              <div className="p-1 border-r border-gray-200 text-center">
                <span className="text-gray-300">-</span>
              </div>
              <div className="p-1 text-center">
                <span className="text-gray-300">-</span>
              </div>
            </div>
          </div>
          <div className="flex justify-between text-[10px] text-gray-400">
            <span className="flex items-center gap-1">
              <Users size={10} className="text-[#e9646f]" /> 3 gangs planned
            </span>
            <span className="flex items-center gap-1">
              <Clock size={10} className="text-[#e9646f]" /> 15 shifts total
            </span>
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
            What you set up in <span className="text-[#e9646f]">Plan</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto font-normal">
            Six components that define how your project runs. Configure once,
            benefit for the entire project lifecycle.
          </p>
        </div>

        <div className="max-w-6xl mx-auto space-y-16">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col lg:flex-row gap-8 items-start"
            >
              {/* Text Section: 
                  - Mobile (default): order-2 (Bottom)
                  - Desktop Even (0, 2): lg:order-1 (Left)
                  - Desktop Odd (1, 3): lg:order-2 (Right)
              */}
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
                      Step {item.step}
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
                      Who sets it up:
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

              {/* Visual Section:
                  - Mobile (default): order-1 (Top)
                  - Desktop Even (0, 2): lg:order-2 (Right)
                  - Desktop Odd (1, 3): lg:order-1 (Left)
              */}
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
                      {item.step === "03" ? (
                        <span className="text-[10px] text-[#a8b9d1] bg-[#31415b] px-2 py-0.5 rounded">
                          Import
                        </span>
                      ) : item.step === "04" ? (
                        <span className="text-[10px] text-[#a8b9d1] bg-[#31415b] px-2 py-0.5 rounded">
                          Built-in
                        </span>
                      ) : item.step === "06" ? (
                        <span className="text-[10px] text-[#a8b9d1] bg-[#31415b] px-2 py-0.5 rounded">
                          10 mins
                        </span>
                      ) : item.step === "02" ? (
                        <span className="text-[10px] text-[#e9646f] bg-[#d64d58] px-2 py-0.5 rounded">
                          Reusable
                        </span>
                      ) : (
                        <span className="text-[10px] text-[#a8b9d1] bg-[#31415b] px-2 py-0.5 rounded">
                          Import
                        </span>
                      )}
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

// --- Prepopulation Tool ---
const Prepopulation = () => (
  <section className="py-24 bg-[#233042] text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-navy-300)_0%,_transparent_70%)] opacity-20"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-[#e9646f]/10 text-[#e9646f] border border-[#e9646f]/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-6 uppercase">
          <Wand2 size={12} />
          Smart Import
        </div>
        <h2 className="text-3xl md:text-5xl font-medium mb-6 tracking-wide text-white">
          Import hours of work{" "}
          <span className="text-[#e9646f]">in seconds.</span>
        </h2>
        <p className="text-[#a8b9d1] text-lg max-w-2xl mx-auto font-light leading-relaxed">
          Don't type it out. Gather's prepopulation engine reads your tender
          files, maps the columns intelligently, and builds your project
          structure instantly.
        </p>
      </div>

      {/* Pipeline Visualization */}
      <div className="relative max-w-5xl mx-auto">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#31415b] to-transparent -translate-y-1/2 z-0"></div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {/* Step 1: Input */}
          <div className="bg-[#31415b]/40 backdrop-blur-md rounded-2xl p-8 border border-[#a8b9d1]/10 flex flex-col items-center text-center group hover:bg-[#31415b]/60 transition-all duration-500">
            <div className="w-16 h-16 bg-[#233042] rounded-2xl flex items-center justify-center mb-6 shadow-xl relative">
              <div className="absolute -top-2 -right-2 bg-[#e9646f] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                RAW
              </div>
              <FileSpreadsheet
                size={32}
                className="text-[#a8b9d1] group-hover:text-white transition-colors"
              />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">
              1. Upload Source
            </h3>
            <p className="text-sm text-[#a8b9d1] leading-relaxed">
              Drag & drop your Excel tender build-up, CSV bill of quantities, or
              P6 .xml schedule.
            </p>

            {/* File Types Pills */}
            <div className="flex gap-2 mt-6 justify-center">
              <span className="text-[10px] bg-[#233042] text-[#a8b9d1] px-2 py-1 rounded border border-[#a8b9d1]/20">
                .XLSX
              </span>
              <span className="text-[10px] bg-[#233042] text-[#a8b9d1] px-2 py-1 rounded border border-[#a8b9d1]/20">
                .CSV
              </span>
              <span className="text-[10px] bg-[#233042] text-[#a8b9d1] px-2 py-1 rounded border border-[#a8b9d1]/20">
                .XML
              </span>
            </div>
          </div>

          {/* Step 2: Process (Center) */}
          <div className="relative">
            {/* Arrow Connector (Desktop) */}
            <div className="hidden md:block absolute top-1/2 -left-4 -translate-y-1/2 text-[#31415b] z-20">
              <ArrowRight size={24} />
            </div>

            <div className="bg-gradient-to-b from-[#31415b] to-[#233042] rounded-2xl p-1 p-[2px]">
              {" "}
              {/* Gradient Border effect */}
              <div className="bg-[#233042] rounded-2xl p-8 h-full flex flex-col items-center text-center relative overflow-hidden">
                {/* Pulse Effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#e9646f]/20 rounded-full blur-2xl animate-pulse"></div>

                <div className="w-16 h-16 bg-[#e9646f] rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-[#e9646f]/20 z-10">
                  <Network size={32} className="text-white animate-pulse" />
                </div>
                <h3 className="text-xl font-medium text-white mb-2 z-10">
                  2. Smart Map
                </h3>
                <p className="text-sm text-[#a8b9d1] leading-relaxed z-10">
                  Our engine identifies your columns. It suggests mapping
                  'Activity ID' to 'WBS Code' automatically.
                </p>

                {/* Abstract Mapping UI */}
                <div className="mt-6 w-full bg-[#31415b]/50 rounded-lg p-3 border border-[#a8b9d1]/10 text-xs z-10">
                  <div className="flex justify-between items-center mb-2 pb-2 border-b border-[#a8b9d1]/10">
                    <span className="text-[#a8b9d1]">Column A</span>
                    <ArrowRight size={10} className="text-[#e9646f]" />
                    <span className="text-white font-medium">
                      Activity Name
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[#a8b9d1]">Column B</span>
                    <ArrowRight size={10} className="text-[#e9646f]" />
                    <span className="text-white font-medium">Unit Rate</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Arrow Connector (Desktop) */}
            <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 text-[#31415b] z-20">
              <ArrowRight size={24} />
            </div>
          </div>

          {/* Step 3: Output */}
          <div className="bg-[#31415b]/40 backdrop-blur-md rounded-2xl p-8 border border-[#a8b9d1]/10 flex flex-col items-center text-center group hover:bg-[#31415b]/60 transition-all duration-500">
            <div className="w-16 h-16 bg-[#233042] rounded-2xl flex items-center justify-center mb-6 shadow-xl relative">
              <div className="absolute -top-2 -right-2 bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                LIVE
              </div>
              <CheckCircle
                size={32}
                className="text-green-400 group-hover:scale-110 transition-transform"
              />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">
              3. Ready to Record
            </h3>
            <p className="text-sm text-[#a8b9d1] leading-relaxed">
              Your WBS, rates, and resources are instantly live on mobile
              devices. Site teams can start recording.
            </p>

            {/* Success Indicator */}
            <div className="mt-6 flex items-center gap-2 text-green-400 text-xs font-medium bg-green-900/20 px-3 py-1.5 rounded-full border border-green-900/50">
              <Check size={12} />
              <span>Project Created Successfully</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Testimonial 2 ---
const Testimonial2 = () => (
  <section className="py-12 bg-gray-50 border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-500 flex-shrink-0">
          <User size={32} />
        </div>
        <div>
          <blockquote className="text-xl text-[#233042] mb-4 leading-relaxed">
            "By pre-loading our WBS and productivity targets in Plan, we ensure
            every shift record automatically feeds our CVR. We stopped spending
            days cleaning data and started managing performance against the
            tender."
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

// --- Integration / Flow ---
const SiteFlow = () => (
  <section className="py-16 bg-white border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-medium text-[#233042] mb-4 tracking-wide">
          Plan is the foundation
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Everything downstream depends on what you set up here. Get Plan right,
          and Record, AI Agent, and Report just work.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mb-12">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="bg-[#e9646f]/10 rounded-xl p-5 border-2 border-[#e9646f] w-full md:w-40 text-center shadow-lg relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#e9646f] text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">
              You Are Here
            </div>
            <div className="w-10 h-10 bg-[#e9646f] rounded-lg flex items-center justify-center text-white text-lg mb-2 mx-auto">
              <Network size={20} />
            </div>
            <h3 className="font-medium text-[#e9646f] text-sm">Plan</h3>
            <p className="text-[10px] text-[#e9646f]">Project Setup</p>
          </div>

          <div className="hidden md:block text-gray-300">
            <ArrowRight size={20} />
          </div>
          <div className="md:hidden text-gray-300">
            <ChevronDown size={20} />
          </div>

          <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 w-full md:w-40 text-center">
            <div className="w-10 h-10 bg-[#a8b9d1]/20 text-[#233042] rounded-lg flex items-center justify-center text-lg mb-2 mx-auto">
              <ClipboardCheck size={20} />
            </div>
            <h3 className="font-medium text-[#233042] text-sm">Record</h3>
            <p className="text-[10px] text-gray-400">Site Capture</p>
          </div>

          <div className="hidden md:block text-gray-300">
            <ArrowRight size={20} />
          </div>
          <div className="md:hidden text-gray-300">
            <ChevronDown size={20} />
          </div>

          <div className="flex flex-col gap-3">
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 flex items-center gap-3 w-full md:w-40">
              <div className="w-8 h-8 bg-yellow-100 text-yellow-600 rounded flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-[#233042]">
                  AI Agent
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 flex items-center gap-3 w-full md:w-40">
              <div className="w-8 h-8 bg-[#e9646f]/10 text-[#e9646f] rounded flex items-center justify-center">
                <BarChart size={16} />
              </div>
              <div className="text-left">
                <div className="text-xs font-medium text-[#233042]">Report</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
          <h3 className="font-medium text-[#233042] mb-3 text-sm">
            What flows from Plan to everywhere else
          </h3>
          <div className="grid md:grid-cols-4 gap-4 text-xs">
            <div className="text-center">
              <div className="text-[#e9646f] mb-1 mx-auto w-fit">
                <Network size={16} />
              </div>
              <div className="text-gray-500">WBS structure</div>
            </div>
            <div className="text-center">
              <div className="text-[#e9646f] mb-1 mx-auto w-fit">
                <Users size={16} />
              </div>
              <div className="text-gray-500">Resource library</div>
            </div>
            <div className="text-center">
              <div className="text-[#e9646f] mb-1 mx-auto w-fit">
                <Table size={16} />
              </div>
              <div className="text-gray-500">Cost rates</div>
            </div>
            <div className="text-center">
              <div className="text-[#e9646f] mb-1 mx-auto w-fit">
                <Gauge size={16} />
              </div>
              <div className="text-gray-500">Productivity targets</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      q: "How long does setup take?",
      a: "Most projects are set up in a day. Import your WBS and rates from Excel or P6, configure your resource library, and you're ready to go. We'll help with the first one if you want.",
    },
    {
      q: "Do site teams need training?",
      a: "Minimal. Because shifts are prepopulated, supervisors just confirm and adjust what's already there. Most teams are recording within an hour of their first login. The structure does the heavy lifting.",
    },
    {
      q: "What if my WBS changes mid-project?",
      a: "You can add activities, update rates, and modify zones at any time. Historical records stay linked to the original codes, so your reports remain consistent even as the project evolves.",
    },
    {
      q: "Can I reuse the setup on other projects?",
      a: "Yes. Your resource library, productivity baselines, and templates carry across projects. Set up the structure once, refine it, then roll it out across your portfolio.",
    },
    {
      q: "What support do I get during setup?",
      a: "As much as you need. We can do the initial import for you, walk through configuration together, or hand over documentation if you prefer to self-serve. Most clients do a mix.",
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
        <div className="space-y-3">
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
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="py-24 px-4 bg-[#233042] text-white">
    <div className="max-w-4xl mx-auto text-center">
      <h2 className="text-4xl md:text-5xl font-medium mb-6 tracking-wide">
        Ready to get set up?
      </h2>
      <p className="text-[#a8b9d1] text-lg mb-10 font-normal max-w-2xl mx-auto">
        Book a demo and we'll walk through the setup process with your actual
        project data. Import what you have. Start recording straight away.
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
      <PlanFeatures />
      <Prepopulation />
      <Testimonial2 />
      <SiteFlow />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
