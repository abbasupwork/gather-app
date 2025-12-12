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
            Report
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-medium text-[#233042] tracking-wide mb-8 leading-none md:leading-[0.95] drop-shadow-sm">
          Stop chasing data.
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#e9646f] to-[#f8bb53] pb-2">
            Start using it.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-normal">
          When the boards ask about productivity, costs, or progress, you'll
          have the data. Real-time dashboards and professional reports built
          from structured site records.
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
                Key Insights Dashboard — HS2 Euston Approaches
              </span>
            </div>
          </div>
          <div className="p-6 bg-gray-50 min-h-[320px]">
            {/* Sparkline KPI Cards */}
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">
                  Shift Records
                </div>
                <div className="text-2xl font-bold text-[#233042]">1,892</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] text-green-600 font-medium flex items-center gap-0.5">
                    <TrendingUp size={10} /> +8%
                  </span>
                  <div className="flex-1 h-6">
                    <svg viewBox="0 0 100 24" className="w-full h-full">
                      <polyline
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="2"
                        points="0,20 15,18 30,15 45,16 60,12 75,10 90,8 100,5"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">
                  Hours Worked
                </div>
                <div className="text-2xl font-bold text-[#233042]">
                  24.5K
                  <span className="text-sm font-normal text-gray-400">h</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] text-green-600 font-medium flex items-center gap-0.5">
                    <TrendingUp size={10} /> +5%
                  </span>
                  <div className="flex-1 h-6">
                    <svg viewBox="0 0 100 24" className="w-full h-full">
                      <polyline
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="2"
                        points="0,18 20,16 40,14 60,12 80,10 100,8"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">
                  Avg Shift Score
                </div>
                <div className="text-2xl font-bold text-[#233042]">87.4</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] text-green-600 font-medium flex items-center gap-0.5">
                    <TrendingUp size={10} /> +3.2
                  </span>
                  <div className="flex-1 h-6">
                    <svg viewBox="0 0 100 24" className="w-full h-full">
                      <polyline
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="2"
                        points="0,16 25,14 50,12 75,10 100,8"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">
                  Non-Productive
                </div>
                <div className="text-2xl font-bold text-[#233042]">
                  156.8
                  <span className="text-sm font-normal text-gray-400">h</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] text-green-600 font-medium flex items-center gap-0.5">
                    <TrendingDown size={10} /> -12%
                  </span>
                  <div className="flex-1 h-6">
                    <svg viewBox="0 0 100 24" className="w-full h-full">
                      <polyline
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="2"
                        points="0,8 25,10 50,12 75,16 100,18"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            {/* Chart placeholders */}
            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 bg-white rounded-lg border border-gray-200 p-4 h-40">
                <div className="text-xs font-medium text-[#233042] mb-2">
                  Productivity Trend
                </div>
                <div className="h-28 flex items-end gap-2">
                  {[60, 75, 65, 80, 70, 85, 78, 92].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t ${
                        i === 7 ? "bg-[#e9646f]" : "bg-[#233042]"
                      }`}
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-4 h-40">
                <div className="text-xs font-medium text-[#233042] mb-2">
                  Resource Split
                </div>
                <div className="flex items-center justify-center h-28">
                  <div className="relative w-24 h-24">
                    <svg viewBox="0 0 36 36" className="w-full h-full">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#233042"
                        strokeWidth="3"
                        strokeDasharray="60, 100"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#e9646f"
                        strokeWidth="3"
                        strokeDasharray="25, 100"
                        strokeDashoffset="-60"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#f8bb53"
                        strokeWidth="3"
                        strokeDasharray="15, 100"
                        strokeDashoffset="-85"
                      />
                    </svg>
                  </div>
                </div>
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
          When you manage by{" "}
          <span className="text-[#e9646f]">monthly reports.</span>
        </h2>
        <p className="text-[#a8b9d1] text-lg leading-relaxed font-normal">
          Waiting until month end to see your numbers means problems grow
          unchecked. By the time the spreadsheet lands, the damage is done.
          You're managing by rearview mirror.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-[#31415b] rounded-xl p-6 border border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#e9646f] rounded-lg flex items-center justify-center text-white">
              <X size={20} />
            </div>
            <h3 className="font-medium text-white">Managing in the dark</h3>
          </div>
          <ul className="space-y-3 text-sm text-[#a8b9d1]">
            {[
              "Productivity problems spotted weeks after they started",
              "CVR assembled from scattered spreadsheets and guesswork",
              "Each project reports differently — no way to compare",
              "Board asks questions you can't confidently answer",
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
            <h3 className="font-medium text-white">Managing by data</h3>
          </div>
          <ul className="space-y-3 text-sm text-[#a8b9d1]">
            {[
              "Daily visibility into planned vs actual performance",
              "CVR data flowing automatically from site records",
              "Same structure across all projects — instant comparison",
              "Confident answers backed by real-time evidence",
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
          Report turns site records into answers. In real time. Not at month
          end.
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

// --- Report Features Component ---
const ReportFeatures = () => {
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
      title: "Productivity Dashboard",
      icon: Activity,
      desc: "See exactly how your teams are performing against tender rates. Track output per hour, per gang, per activity. Spot variances before they become problems.",
      why: "If you priced excavation at 2.5 m³/hour and you're achieving 2.1 m³/hour, you're losing money. Gather shows you this variance as it happens, not at month end.",
      who: "Project Manager, Site Manager",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Daily Output</span>
            <span className="text-[10px] text-gray-400">Tue 28 Nov</span>
          </div>
          <div className="space-y-3 flex-grow">
            <div className="p-3 bg-gray-50 rounded border border-gray-100">
              <div className="flex justify-between mb-1">
                <span className="font-medium text-[#233042]">Excavation</span>
                <span className="text-green-600 text-[10px] flex items-center gap-1">
                  <ArrowUpRight size={10} /> +8%
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-gray-500 mb-2">
                <span>Actual: 2.7 m³/hr</span>
                <span>Target: 2.5 m³/hr</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-green-500 h-1.5 rounded-full"
                  style={{ width: "108%" }}
                ></div>
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded border border-gray-100">
              <div className="flex justify-between mb-1">
                <span className="font-medium text-[#233042]">Piling (CFA)</span>
                <span className="text-[#e9646f] text-[10px] flex items-center gap-1">
                  <ArrowDownRight size={10} /> -12%
                </span>
              </div>
              <div className="flex justify-between text-[10px] text-gray-500 mb-2">
                <span>Actual: 0.7 nr/hr</span>
                <span>Target: 0.8 nr/hr</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-[#e9646f] h-1.5 rounded-full"
                  style={{ width: "87%" }}
                ></div>
              </div>
            </div>
            <div className="p-3 bg-gray-50 rounded border border-gray-100">
              <div className="flex justify-between mb-1">
                <span className="font-medium text-[#233042]">
                  Reinforcement
                </span>
                <span className="text-gray-500 text-[10px]">On Target</span>
              </div>
              <div className="flex justify-between text-[10px] text-gray-500 mb-2">
                <span>Actual: 1.2 t/hr</span>
                <span>Target: 1.2 t/hr</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-[#233042] h-1.5 rounded-full"
                  style={{ width: "100%" }}
                ></div>
              </div>
            </div>
          </div>
          <div className="mt-auto pt-2 text-[9px] text-gray-400 text-center flex items-center justify-center gap-1">
            <Activity size={10} /> Live shift data
          </div>
        </div>
      ),
    },
    {
      step: "02",
      title: "Cost Value Reconciliation",
      icon: DollarSign,
      desc: "CVR data flows automatically from site records. Labour hours, plant usage, materials consumed — all linked to your WBS and cost codes. No more manual spreadsheet assembly.",
      why: "QSs spend days compiling CVR data from multiple sources. Gather does it continuously, so the CVR is always current and built on evidence, not estimates.",
      who: "QS, Commercial Manager",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">CVR Summary</span>
            <span className="text-[10px] bg-[#233042] text-white px-2 py-0.5 rounded">
              Period 8
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="text-center p-2 bg-gray-50 rounded border border-gray-100">
              <div className="text-[9px] text-gray-500 uppercase">
                Cost to Date
              </div>
              <div className="text-lg font-bold text-[#233042]">£842k</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded border border-gray-100">
              <div className="text-[9px] text-gray-500 uppercase">
                Value Earned
              </div>
              <div className="text-lg font-bold text-[#233042]">£915k</div>
            </div>
          </div>
          <div className="p-3 bg-green-50 border border-green-100 rounded mb-4">
            <div className="flex justify-between items-center">
              <span className="text-green-800 font-medium">Net Margin</span>
              <span className="text-xl font-bold text-green-600">+8.6%</span>
            </div>
            <div className="text-right text-[9px] text-green-700">£73,000</div>
          </div>
          <div className="space-y-1 text-[10px]">
            <div className="flex justify-between border-b border-gray-50 pb-1">
              <span className="text-gray-500">Labour</span>
              <span className="text-[#233042]">£420k</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-1">
              <span className="text-gray-500">Plant</span>
              <span className="text-[#233042]">£210k</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Materials</span>
              <span className="text-[#233042]">£212k</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "03",
      title: "Planned vs Actual",
      icon: TrendingUp,
      desc: "Compare what you tendered against what's actually happening. See where you're winning, where you're losing, and why. Activity by activity, week by week.",
      why: "Capturing 'planned vs actual' helps demonstrate delay and disruption. It's a contractual superpower for NEC claims and a management tool for spotting drift early.",
      who: "QS, Project Manager",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">
              Cumulative Progress
            </span>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-[9px] text-gray-400">
                <div className="w-2 h-2 rounded-full bg-gray-300"></div> Plan
              </span>
              <span className="flex items-center gap-1 text-[9px] text-[#233042]">
                <div className="w-2 h-2 rounded-full bg-[#f8bb53]"></div> Actual
              </span>
            </div>
          </div>

          {/* Chart Area Mock */}
          <div className="flex-grow flex items-end justify-between gap-1 h-32 px-2 pb-2 border-b border-l border-gray-200 mb-2 relative">
            {/* Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="border-t border-gray-50 w-full"></div>
              <div className="border-t border-gray-50 w-full"></div>
              <div className="border-t border-gray-50 w-full"></div>
            </div>

            {/* Bars */}
            {[40, 45, 55, 60, 75, 80].map((h, i) => (
              <div key={i} className="w-full flex gap-0.5 items-end h-full">
                <div
                  className="w-1/2 bg-gray-200 rounded-t-sm"
                  style={{ height: `${h}%` }}
                ></div>
                <div
                  className="w-1/2 bg-[#f8bb53] rounded-t-sm"
                  style={{ height: `${h - i * 2}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-[9px] text-gray-400 px-2">
            <span>Wk 1</span>
            <span>Wk 6</span>
          </div>

          <div className="mt-3 bg-red-50 border border-red-100 rounded p-2 text-[10px] text-red-600 flex items-start gap-2">
            <AlertCircle size={12} className="mt-0.5 flex-shrink-0" />
            <span>Trend Alert: Excavation slipping 4% per week.</span>
          </div>
        </div>
      ),
    },
    {
      step: "04",
      title: "Access Analysis",
      icon: Clock,
      desc: "Break down every possession, line block, or traffic hour working into its component phases. See exactly where time is lost — and where you're beating the plan.",
      why: "Rail access is expensive. If you're losing 15 minutes per possession to late isolation permit handback, that adds up. Gather quantifies it so you can address it.",
      who: "Planner, Site Manager",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Possession #442</span>
            <span className="text-[10px] text-red-500 font-medium">
              Late Start
            </span>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-gray-500">Planned Access</span>
                <span className="text-[#233042]">4h 30m</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 w-full"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-gray-500">Actual Access</span>
                <span className="text-[#233042]">3h 45m</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden flex">
                <div className="h-full bg-transparent w-[10%]"></div>{" "}
                {/* Delay */}
                <div className="h-full bg-green-500 w-[80%]"></div>
              </div>
              <div className="text-[9px] text-red-500 mt-1 flex items-center gap-1">
                <AlertTriangle size={8} /> 45m delay to isolation handback
              </div>
            </div>
            <div className="bg-gray-50 p-2 rounded text-[10px]">
              <div className="flex justify-between mb-1">
                <span>Productivity Impact</span>
                <span className="text-red-500">-12%</span>
              </div>
              <div className="flex justify-between">
                <span>Cost Impact</span>
                <span className="text-red-500">£1,200</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "05",
      title: "Resource Reports",
      icon: Users,
      desc: "Track labour and plant hours across your project. See allocation by person, role, supplier, or activity. Identify who's being deployed where — and whether hours match what you're paying for.",
      why: "Subcontractor invoices often don't match site reality. Gather gives you objective data to verify hours worked, by person, by day, with start/end times.",
      who: "Commercial Manager, Site Manager",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">Weekly Resources</span>
            <span className="text-[10px] text-gray-400">Wk 42</span>
          </div>
          <div className="flex-grow flex items-end gap-2 h-24 mb-3 border-b border-gray-100 pb-1">
            {[40, 65, 50, 80, 45, 60, 30].map((h, i) => (
              <div
                key={i}
                className="flex-1 flex flex-col justify-end h-full gap-0.5"
              >
                <div
                  className="w-full bg-[#f8bb53] rounded-t-sm"
                  style={{ height: `${h * 0.3}%` }}
                ></div>
                <div
                  className="w-full bg-[#233042] rounded-t-sm"
                  style={{ height: `${h * 0.7}%` }}
                ></div>
              </div>
            ))}
          </div>
          <div className="flex gap-4 text-[9px] justify-center mb-3">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#233042] rounded-full"></div> Labour
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#f8bb53] rounded-full"></div> Plant
            </span>
          </div>
          <div className="bg-gray-50 rounded p-2 text-[10px] space-y-1">
            <div className="flex justify-between">
              <span className="text-gray-500">Total Labour</span>
              <span className="font-medium text-[#233042]">845 hrs</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Total Plant</span>
              <span className="font-medium text-[#233042]">210 hrs</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      step: "06",
      title: "HSQE Log",
      icon: Shield,
      desc: "Health, Safety, Quality, and Environmental observations in one place. Filter by category, assignee, or date. Built-in fatigue scoring flags at-risk workers automatically.",
      why: "Near misses, fatigue flags, and quality observations are captured during shift recording — not in a separate system. Everything is linked and searchable.",
      who: "H&S Manager, Project Director",
      visual: (
        <div className="bg-white rounded-lg border border-gray-200 p-4 h-full font-mono text-xs flex flex-col">
          <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
            <span className="font-bold text-[#233042]">HSQE Observations</span>
            <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded">
              2 New
            </span>
          </div>
          <div className="space-y-2">
            <div className="p-2 border border-l-4 border-l-red-500 border-gray-100 rounded bg-white shadow-sm">
              <div className="flex justify-between mb-1">
                <span className="text-[10px] font-bold text-red-600">
                  SAFETY
                </span>
                <span className="text-[9px] text-gray-400">10:00</span>
              </div>
              <p className="text-[10px] text-[#233042] line-clamp-2">
                Near miss: Excavator swing radius encroachment in Zone A.
              </p>
            </div>
            <div className="p-2 border border-l-4 border-l-blue-500 border-gray-100 rounded bg-white shadow-sm">
              <div className="flex justify-between mb-1">
                <span className="text-[10px] font-bold text-blue-600">
                  HEALTH
                </span>
                <span className="text-[9px] text-gray-400">08:00</span>
              </div>
              <p className="text-[10px] text-[#233042] line-clamp-2">
                Fatigue alert: J. Doe exceeded consecutive shift limit.
              </p>
            </div>
            <div className="p-2 border border-l-4 border-l-green-500 border-gray-100 rounded bg-white shadow-sm">
              <div className="flex justify-between mb-1">
                <span className="text-[10px] font-bold text-green-600">
                  QUALITY
                </span>
                <span className="text-[9px] text-gray-400">Yesterday</span>
              </div>
              <p className="text-[10px] text-[#233042] line-clamp-2">
                Rebar inspection passed for Pour 4B.
              </p>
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
            Six dashboards.{" "}
            <span className="text-[#e9646f]">One source of truth.</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto font-normal">
            Every dashboard connects to the same structured site records. Filter
            by project, date range, activity, or tag — and watch the data update
            across every view.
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
                      Dashboard {item.step}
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
                      Who uses it:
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
                        Live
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

// --- Branded Reports & Gallery ---
const ReportsGallery = () => (
  <section className="py-20 bg-gray-50 border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-medium text-[#233042] mb-6 tracking-wide">
          Professional reports.{" "}
          <span className="text-[#e9646f]">Ready to share.</span>
        </h2>
        <p className="text-lg text-gray-500 max-w-3xl mx-auto font-normal">
          Every shift generates a branded PDF. Aggregate data into summary
          reports with a few clicks. Export to PDF or CSV for board packs,
          client meetings, or audit trails.
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
        {/* Card 1: Branded Shift PDFs */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#e9646f] rounded-xl flex items-center justify-center text-white">
              <FileText size={24} />
            </div>
            <h3 className="text-xl font-medium text-[#233042]">
              Branded Shift PDFs
            </h3>
          </div>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Every shift record generates a professional, client-ready PDF. Your
            branding, shift scores at the top, all activities and resources
            documented. Share with confidence.
          </p>

          <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 font-mono">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200">
              <FileText size={16} className="text-[#e9646f]" />
              <span className="text-xs font-medium text-[#233042]">
                Shift Report — 07/02/2025
              </span>
              <span className="ml-auto text-[9px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-medium">
                Score: 94
              </span>
            </div>
            <div className="space-y-2 text-[10px] text-gray-500">
              <div className="flex justify-between">
                <span>Assignee:</span>
                <span className="text-[#233042]">John Smith</span>
              </div>
              <div className="flex justify-between">
                <span>Location:</span>
                <span className="text-[#233042]">TRS Zone A</span>
              </div>
              <div className="flex justify-between">
                <span>Hours worked:</span>
                <span className="text-[#233042]">10.5h</span>
              </div>
              <div className="flex justify-between">
                <span>Activities:</span>
                <span className="text-[#233042]">Excavation, Blinding</span>
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-gray-200 flex justify-between items-center">
              <span className="text-[9px] text-gray-400">
                Includes photos, resources, HSQE notes
              </span>
              <Download size={14} className="text-[#e9646f]" />
            </div>
          </div>
        </div>

        {/* Card 2: Summary Reports */}
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#f8bb53] rounded-xl flex items-center justify-center text-white">
              <Layers size={24} />
            </div>
            <h3 className="text-xl font-medium text-[#233042]">
              Summary Reports
            </h3>
          </div>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Aggregate data across multiple shifts into combined reports. Filter
            by date range, tag, or activity. Download as PDF or CSV. Perfect for
            weekly reviews or period reports.
          </p>

          <div className="space-y-2 font-mono">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#f8bb53] transition-colors cursor-pointer">
              <Clock size={16} className="text-blue-500" />
              <span className="text-sm text-[#233042]">Access Reports</span>
              <ChevronRight size={14} className="text-gray-400 ml-auto" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#f8bb53] transition-colors cursor-pointer">
              <TrendingUp size={16} className="text-green-500" />
              <span className="text-sm text-[#233042]">Progress Reports</span>
              <ChevronRight size={14} className="text-gray-400 ml-auto" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#f8bb53] transition-colors cursor-pointer">
              <Users size={16} className="text-purple-500" />
              <span className="text-sm text-[#233042]">Resource Reports</span>
              <ChevronRight size={14} className="text-gray-400 ml-auto" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#f8bb53] transition-colors cursor-pointer">
              <Shield size={16} className="text-red-500" />
              <span className="text-sm text-[#233042]">
                Health & Safety Reports
              </span>
              <ChevronRight size={14} className="text-gray-400 ml-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="lg:w-1/2">
          <div className="inline-flex items-center gap-2 bg-[#f8bb53]/10 text-[#f8bb53] border border-[#f8bb53]/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider mb-4 uppercase">
            <ImageIcon size={12} /> Gallery
          </div>
          <h2 className="text-3xl md:text-4xl font-medium text-[#233042] mb-6 tracking-wide">
            See your project.{" "}
            <span class="text-[#e9646f]">Without site visits.</span>
          </h2>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Every photo uploaded to a shift record is geotagged and timestamped.
            Our Gallery feature plots them on a map, letting you visualise
            progress over time and understand asset condition remotely.
          </p>
          <ul className="space-y-3 mb-8">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-[#e9646f] mt-1 flex-shrink-0" />
              <span className="text-sm text-gray-600">
                Geotagged photos plotted on project map
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CalendarRange
                size={16}
                className="text-[#e9646f] mt-1 flex-shrink-0"
              />
              <span className="text-sm text-gray-600">
                Filter by date range to see progress over time
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Search size={16} className="text-[#e9646f] mt-1 flex-shrink-0" />
              <span className="text-sm text-gray-600">
                Search by location to substantiate events
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Share2 size={16} className="text-[#e9646f] mt-1 flex-shrink-0" />
              <span className="text-sm text-gray-600">
                Share visual evidence with clients and stakeholders
              </span>
            </li>
          </ul>
        </div>

        <div className="lg:w-1/2">
          <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-xl">
            <div className="bg-[#233042] px-4 py-3 flex items-center gap-2">
              <ImageIcon size={16} className="text-[#f8bb53]" />
              <span className="text-white text-sm font-medium">
                Gallery — Siteview
              </span>
            </div>
            <div
              className="p-4 relative"
              style={{
                height: "320px",
                background: "linear-gradient(135deg, #e8f4f8 0%, #d4e8d4 100%)",
              }}
            >
              {/* Map placeholder */}
              <div className="absolute inset-4 rounded-xl overflow-hidden border border-gray-200 bg-white/50">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                ></div>

                {/* Pins */}
                <div className="absolute left-1/4 top-1/3">
                  <div className="w-8 h-8 bg-[#e9646f] rounded-full flex items-center justify-center text-white shadow-lg animate-pulse">
                    <Camera size={16} />
                  </div>
                </div>
                <div className="absolute left-1/2 top-1/2">
                  <div className="w-8 h-8 bg-[#e9646f] rounded-full flex items-center justify-center text-white shadow-lg">
                    <Camera size={16} />
                  </div>
                </div>
                <div className="absolute left-3/4 top-1/4">
                  <div className="w-8 h-8 bg-[#e9646f] rounded-full flex items-center justify-center text-white shadow-lg">
                    <Camera size={16} />
                  </div>
                </div>
                <div className="absolute left-1/3 top-2/3">
                  <div className="w-8 h-8 bg-[#f8bb53] rounded-full flex items-center justify-center text-white shadow-lg font-bold text-xs">
                    12
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
                  <div className="text-[9px] text-gray-500 mb-1">
                    Last 7 days
                  </div>
                  <div className="text-sm font-bold text-[#233042]">
                    47 photos
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Testimonial (Closing) ---
const Testimonial = () => (
  <section className="py-12 bg-gray-50 border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 bg-[#f8bb53]/10 rounded-full flex items-center justify-center text-[#f8bb53] flex-shrink-0">
          <User size={32} />
        </div>
        <div>
          <blockquote className="text-xl text-[#233042] mb-4 leading-relaxed">
            "Gather provides an <strong>at-a-glance health check</strong> on our
            projects. The dashboards allow proactive management — we spot issues
            before they become problems."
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

// --- Live Data Section ---
const LiveData = () => (
  <section className="py-24 bg-[#233042] text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#31415b_0%,_transparent_70%)] opacity-20"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-[#e9646f]/10 text-[#e9646f] border border-[#e9646f]/20 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-6 uppercase">
          <Activity size={12} /> Real-time Updates
        </div>
        <h2 className="text-3xl md:text-5xl font-medium mb-6 tracking-wide text-white">
          Your data. <span className="text-[#e9646f]">Always current.</span>
        </h2>
        <p className="text-[#a8b9d1] text-lg max-w-2xl mx-auto font-light leading-relaxed">
          Every report in Gather updates continuously as site teams record. No
          batch processing, no overnight syncs. When something changes on site,
          your dashboard reflects it immediately.
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[#31415b] to-transparent -translate-y-1/2 z-0"></div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          <div className="bg-[#31415b]/40 backdrop-blur-md rounded-2xl p-8 border border-[#a8b9d1]/10 flex flex-col items-center text-center group hover:bg-[#31415b]/60 transition-all duration-500">
            <div className="w-16 h-16 bg-[#233042] rounded-2xl flex items-center justify-center mb-6 shadow-xl relative">
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
              <ClipboardCheck
                size={32}
                className="text-[#a8b9d1] group-hover:text-white transition-colors"
              />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">
              Site Records
            </h3>
            <p className="text-sm text-[#a8b9d1] leading-relaxed">
              Every shift, labour hour, and quantity captured by your site teams
              flows into Gather.
            </p>
            <div className="mt-6 text-[10px] text-[#a8b9d1] space-y-1">
              <div className="flex items-center gap-2 justify-center">
                <Check size={10} className="text-green-400" /> Shifts logged
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Check size={10} className="text-green-400" /> Quantities
                recorded
              </div>
              <div className="flex items-center gap-2 justify-center">
                <Check size={10} className="text-green-400" /> Resources
                allocated
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 -left-4 -translate-y-1/2 text-[#31415b] z-20">
              <ArrowRight size={24} />
            </div>

            <div className="bg-gradient-to-b from-[#31415b] to-[#233042] rounded-2xl p-[2px]">
              <div className="bg-[#233042] rounded-2xl p-8 h-full flex flex-col items-center text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#e9646f]/20 rounded-full blur-2xl animate-pulse"></div>

                <div className="w-16 h-16 bg-[#e9646f] rounded-2xl flex items-center justify-center mb-6 shadow-lg z-10">
                  <Zap size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-medium text-white mb-2 z-10">
                  Instant Processing
                </h3>
                <p className="text-sm text-[#a8b9d1] leading-relaxed z-10">
                  Gather processes records in real-time. Productivity rates
                  calculated. Costs allocated. Forecasts updated.
                </p>

                <div className="mt-6 bg-[#31415b]/50 rounded-lg p-3 w-full border border-[#a8b9d1]/10 text-xs z-10">
                  <div className="flex items-center justify-between text-[10px] mb-2">
                    <span className="text-[#a8b9d1]">Processing</span>
                    <span className="text-green-400">&lt; 1 second</span>
                  </div>
                  <div className="w-full bg-[#233042] rounded-full h-1">
                    <div
                      className="bg-green-400 h-1 rounded-full animate-pulse"
                      style={{ width: "100%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 text-[#31415b] z-20">
              <ArrowRight size={24} />
            </div>
          </div>

          <div className="bg-[#31415b]/40 backdrop-blur-md rounded-2xl p-8 border border-[#a8b9d1]/10 flex flex-col items-center text-center group hover:bg-[#31415b]/60 transition-all duration-500">
            <div className="w-16 h-16 bg-[#233042] rounded-2xl flex items-center justify-center mb-6 shadow-xl relative">
              <div className="absolute -top-2 -right-2 bg-[#f8bb53] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                LIVE
              </div>
              <BarChart
                size={32}
                className="text-[#f8bb53] group-hover:scale-110 transition-transform"
              />
            </div>
            <h3 className="text-xl font-medium text-white mb-2">
              Live Dashboards
            </h3>
            <p className="text-sm text-[#a8b9d1] leading-relaxed">
              Every chart, metric, and forecast reflects the current state.
              Check your numbers whenever you need them.
            </p>

            <div className="mt-6 flex items-center gap-2 text-[#f8bb53] text-xs font-medium bg-[#f8bb53]/10 px-3 py-1.5 rounded-full border border-[#f8bb53]/20">
              <RefreshCw size={12} className="animate-spin" />
              <span>Updating continuously</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- Platform Flow ---
const SiteFlow = () => (
  <section className="py-16 bg-white border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-3xl font-medium text-[#233042] mb-4 tracking-wide">
          Where Report fits in the platform
        </h2>
        <p className="text-gray-500">
          Site records flow through Gather. Report turns them into answers.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2 mb-12">
        <div className="flex flex-col items-center p-4 rounded-xl bg-gray-50 border border-gray-200 w-40">
          <Network size={32} className="text-[#233042] mb-2" />
          <span className="font-medium text-[#233042] text-sm">Plan</span>
          <span className="text-[10px] text-gray-400">WBS & Budget</span>
        </div>
        <ArrowRight size={20} className="text-gray-300 hidden md:block" />
        <ArrowDownRight size={20} className="text-gray-300 md:hidden" />
        <div className="flex flex-col items-center p-4 rounded-xl bg-gray-50 border border-gray-200 w-40">
          <ClipboardCheck size={32} className="text-[#233042] mb-2" />
          <span className="font-medium text-[#233042] text-sm">Record</span>
          <span className="text-[10px] text-gray-400">Site Capture</span>
        </div>
        <ArrowRight size={20} className="text-gray-300 hidden md:block" />
        <ArrowDownRight size={20} className="text-gray-300 md:hidden" />
        <div className="flex flex-col items-center p-4 rounded-xl bg-[#e9646f] border border-[#e9646f] w-40 shadow-lg relative">
          <div className="absolute -top-2 -right-2 bg-white text-[#e9646f] text-[8px] font-bold px-2 py-0.5 rounded-full border border-[#e9646f] shadow">
            YOU ARE HERE
          </div>
          <BarChart size={32} className="text-white mb-2" />
          <span className="font-medium text-white text-sm">Report</span>
          <span className="text-[10px] text-white/70">Dashboards & PDFs</span>
        </div>
        <ArrowRight size={20} className="text-gray-300 hidden md:block" />
        <ArrowDownRight size={20} className="text-gray-300 md:hidden" />
        <div className="flex flex-col items-center p-4 rounded-xl bg-gray-50 border border-gray-200 w-40">
          <Bot size={32} className="text-[#233042] mb-2" />
          <span className="font-medium text-[#233042] text-sm">AI Agent</span>
          <span className="text-[10px] text-gray-400">Auto-CE Detection</span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
          <h3 className="font-medium text-[#233042] mb-3 text-sm">
            What Report calculates from your data
          </h3>
          <div className="grid md:grid-cols-4 gap-4 text-xs">
            <div className="text-center">
              <Activity size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Shift scores</div>
            </div>
            <div className="text-center">
              <DollarSign size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Cost metrics</div>
            </div>
            <div className="text-center">
              <Clock size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Access analysis</div>
            </div>
            <div className="text-center">
              <FileText size={16} className="text-[#e9646f] mb-1 mx-auto" />
              <div className="text-gray-500">Summary reports</div>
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
      q: "How quickly do dashboards update?",
      a: "In real-time. As soon as a supervisor submits a shift record on site, the data flows through to your dashboards. There's no batch processing or overnight sync — if it's recorded, it's in Report.",
    },
    {
      q: "Can I export reports to Excel?",
      a: "Yes. Every dashboard and table in Gather can be exported to Excel or CSV with one click. You can also connect directly via API to feed your existing BI tools.",
    },
    {
      q: "Is it compatible with Power BI?",
      a: "Absolutely. We offer a native Power BI connector so you can pull live Gather data into your corporate dashboards without manual exports.",
    },
    {
      q: "Can I customize the dashboards?",
      a: "Yes. You can filter by date range, project, zone, activity type, and more. We can also configure custom reports to match your specific CVR structure.",
    },
    {
      q: "Do you have a Reporting API?",
      a: "Yes. Gather provides API access to integrate your reporting data with third-party systems — document management, contract management, or BI tools. Secure links allow you to pull structured shift data into your existing workflows programmatically.",
    },
    {
      q: "Are shift PDFs branded with our logo?",
      a: "Yes. Every shift report PDF includes your branding. The shift score appears at the top for quick reference, followed by all activities, resources, photos, and HSQE notes. Professional, client-ready documents you can share with confidence.",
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
        Ready to see your numbers?
      </h2>
      <p className="text-[#a8b9d1] text-lg mb-10 font-normal max-w-2xl mx-auto">
        Book a demo and we'll walk through the dashboards with your actual
        project data. See productivity rates, CVR metrics, and forecasts in
        real-time.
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
      <ReportFeatures />
      <ReportsGallery />
      <Testimonial />
      <LiveData />
      <SiteFlow />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
