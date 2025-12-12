import React, { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Play,
  FileText,
  Table,
  Clock,
  X,
  WifiOff,
  Keyboard,
  Check,
  User,
  ArrowRight,
  Presentation,
  UserCheck,
  Headphones,
  TrendingUp,
  MapPin,
  Plus,
  Shield,
  Zap,
  ClipboardList,
  MailOpen,
  TriangleAlert,
  Network,
  ClipboardCheck,
  BarChart,
  Bot,
  Plug,
  FileSpreadsheet,
  Smartphone,
  Menu,
  Truck,
} from "lucide-react";

// --- Styles & Assets ---
const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@400;500;600&display=swap');


    :root {
      --color-navy-100: #a8b9d1;
      --color-navy-200: #384c6c;
      --color-navy-300: #31415b;
      --color-navy-400: #233042;
      --color-coral-400: #e9646f;
      --color-coral-500: #d64d58;
      --color-yellow-400: #f8bb53;
      --color-yellow-500: #e0a845;
    }


    body { font-family: 'Inter', sans-serif; }
    .font-platform { font-family: 'Montserrat', sans-serif; }
   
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


    @keyframes pulse-glow {
      0%, 100% { box-shadow: 0 0 20px rgba(233, 100, 111, 0.3); }
      50% { box-shadow: 0 0 40px rgba(233, 100, 111, 0.5); }
    }
    .pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
  `}</style>
);

// --- Brand Color Constants for Consistency ---
const COLORS = {
  navy400: "#233042",
  coral400: "#e9646f",
  yellow400: "#f8bb53",
  navy300: "#31415b",
  navy200: "#384c6c",
  gray500: "#6b7280",
};

// --- Reusable Walkthrough Components ---

const WalkthroughStep = ({
  stepNumber,
  title,
  description,
  badge,
  children,
  isLeftAligned,
}) => (
  <div
    className={`flex flex-col md:flex-row gap-8 items-center group ${
      isLeftAligned ? "" : "md:flex-row-reverse"
    }`}
  >
    <div className="w-full md:w-1/2">
      <div className="flex items-center gap-4 mb-4">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
            stepNumber === 8 ? "bg-green-500" : "bg-[#e9646f]"
          }`}
        >
          {stepNumber}
        </div>
        <h3 className="text-lg font-medium text-[#233042]">{title}</h3>
        {badge && (
          <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded font-medium">
            {badge}
          </span>
        )}
      </div>
      <p className="text-gray-500 text-sm">{description}</p>
    </div>
    <div className="w-full md:w-1/2 flex justify-center">
      <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-4 font-platform max-w-[280px] w-full transform hover:scale-105 transition-transform duration-500">
        <div className="text-xs font-medium text-[#233042] mb-3">{title}</div>
        {children}
      </div>
    </div>
  </div>
);

// --- Main Components ---

const Nav = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 tech-glass transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
            <div className="w-9 h-9 bg-[#233042] rounded-lg flex items-center justify-center text-white font-medium shadow-lg group-hover:bg-[#e9646f] transition-colors duration-300">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                ></path>
              </svg>
            </div>
            <span className="font-medium text-xl tracking-wider text-[#233042]">
              gather
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-10 items-center">
            <div className="relative group">
              <button className="text-sm font-medium text-[#e9646f] transition-colors tracking-wide flex items-center gap-1 border-b-2 border-[#e9646f] pb-1">
                Platform
                <ChevronDown size={14} />
              </button>
            </div>
            <a
              href="#"
              className="text-sm font-medium text-gray-500 hover:text-[#e9646f] transition-colors tracking-wide"
            >
              For Contractors
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-500 hover:text-[#e9646f] transition-colors tracking-wide"
            >
              For Clients
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#"
              className="text-sm font-medium text-[#233042] hover:text-[#e9646f] transition-colors tracking-wide"
            >
              Sign in
            </a>
            <a
              href="#"
              className="bg-[#233042] hover:bg-[#31415b] text-white px-5 py-2.5 rounded text-sm font-medium transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 tracking-wide"
            >
              Book Demo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-[#233042]"
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 shadow-xl">
          <div className="flex flex-col space-y-4">
            <a href="#" className="text-sm font-medium text-[#e9646f]">
              Platform
            </a>
            <a href="#" className="text-sm font-medium text-gray-600">
              For Contractors
            </a>
            <a href="#" className="text-sm font-medium text-gray-600">
              For Clients
            </a>
            <hr />
            <a href="#" className="text-sm font-medium text-[#233042]">
              Sign in
            </a>
            <a
              href="#"
              className="bg-[#233042] text-white px-5 py-2.5 rounded text-sm font-medium text-center"
            >
              Book Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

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
          <span className="text-xs font-medium text-gray-500 tracking-wide">
            Platform
          </span>
          <ChevronRight size={10} className="text-gray-300 mx-2" />
          <span className="text-xs font-medium text-[#e9646f] tracking-wide">
            Record
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-medium text-[#233042] tracking-wide mb-8 leading-none md:leading-[0.95] drop-shadow-sm">
          Your supervisors will
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#e9646f] to-[#f8bb53] pb-2">
            actually use this one.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-normal">
          Voice entry, offline capability, and up to 64% pre-filled. Built for
          people who wear hard hats, not headsets. We train them in person.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          <a
            href="#"
            className="group bg-[#e9646f] hover:bg-[#233042] text-white px-8 py-4 rounded font-medium text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 tracking-wide"
          >
            Book a Demo
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <button
            className="bg-white/80 backdrop-blur-sm hover:bg-white text-[#233042] border border-gray-300 px-8 py-4 rounded font-medium text-base shadow-sm transition-all hover:border-[#384c6c] flex items-center justify-center tracking-wide gap-2 group"
            aria-label="Try Interactive Demo"
          >
            <Play
              size={20}
              className="text-[#e9646f] group-hover:scale-110 transition-transform fill-[#e9646f]"
            />
            Try Interactive Demo
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-8">
        <div
          className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-[#233042] group cursor-pointer"
          tabIndex="0"
          aria-label="Play product video"
        >
          <div className="aspect-video bg-gradient-to-br from-[#233042] to-[#31415b] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-[#233042]/80"></div>
            <div className="relative z-10 flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-[#e9646f] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 pulse-glow">
                <Play size={24} className="text-white fill-white ml-1" />
              </div>
              <span className="text-white font-medium tracking-wide text-center px-4">
                Watch a supervisor complete a full shift record in under 5
                minutes
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#233042] to-transparent"></div>
          </div>
        </div>
      </div>

      <div className="mt-16 max-w-4xl mx-auto">
        <p className="text-center text-gray-500 text-sm mb-8">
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

const ProblemSection = () => (
  <section className="py-16 bg-[#233042] text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_white,_transparent_70%)] pointer-events-none opacity-10"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-medium mb-6 tracking-wide">
          You've tried this before.{" "}
          <span className="text-[#e9646f]">It didn't stick.</span>
        </h2>
        <p className="text-[#a8b9d1] text-lg leading-relaxed font-normal">
          Paper diaries get lost. Excel has no evidence value. And the last app
          you deployed? Nobody used it after week two.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-[#e9646f] uppercase tracking-widest mb-4">
            The paper & Excel problem
          </h3>
          {[
            {
              icon: FileText,
              title: "Paper diaries get lost",
              desc: "Left in site cabins, damaged by rain, illegible.",
            },
            {
              icon: Table,
              title: "Excel has no evidence value",
              desc: "No photos, GPS, or timestamps. Won't hold up.",
            },
            {
              icon: Clock,
              title: "20+ hours monthly consolidating",
              desc: "QSs spend weekends copying data into spreadsheets.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-[#31415b]/50 rounded-lg p-4 hover:bg-[#31415b] transition-colors"
            >
              <div className="w-10 h-10 bg-[#e9646f]/20 rounded-lg flex items-center justify-center text-[#e9646f] flex-shrink-0">
                <item.icon size={20} />
              </div>
              <div>
                <span className="text-white font-medium block mb-1">
                  {item.title}
                </span>
                <span className="text-[#a8b9d1] text-sm">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-medium text-[#f8bb53] uppercase tracking-widest mb-4">
            Why other apps failed
          </h3>
          {[
            {
              icon: X,
              title: "Too many required fields",
              desc: "20+ minutes per record. Supervisors abandon them.",
            },
            {
              icon: WifiOff,
              title: "No offline capability",
              desc: "Useless in tunnels, basements, and remote sites.",
            },
            {
              icon: Keyboard,
              title: "No voice entry",
              desc: "Typing with cold fingers and gloves? Not happening.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start gap-4 bg-[#31415b]/50 rounded-lg p-4 hover:bg-[#31415b] transition-colors"
            >
              <div className="w-10 h-10 bg-[#f8bb53]/20 rounded-lg flex items-center justify-center text-[#f8bb53] flex-shrink-0">
                <item.icon size={20} />
              </div>
              <div>
                <span className="text-white font-medium block mb-1">
                  {item.title}
                </span>
                <span className="text-[#a8b9d1] text-sm">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ComparisonTable = () => (
  <section className="py-16 bg-white border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-medium text-[#233042] mb-4 tracking-wide">
          How Gather is different
        </h2>
        <p className="text-gray-500">
          Built by QSs who lived these problems. Designed for adoption from day
          one.
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden shadow-lg">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-200">
              <th className="text-left p-4 font-medium text-[#233042]">
                Feature
              </th>
              <th className="text-center p-4 font-medium text-gray-400">
                Generic Apps
              </th>
              <th className="text-center p-4 font-medium text-[#e9646f]">
                Gather
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                feature: "Pre-population",
                bad: "Start from scratch",
                good: "Up to 64% pre-filled",
              },
              {
                feature: "Voice entry",
                bad: "Typing only",
                good: "Works in noisy conditions",
              },
              {
                feature: "Offline capability",
                bad: "Requires signal",
                good: "Days of offline use",
              },
              {
                feature: "Photo evidence",
                bad: "Basic attachments",
                good: "GPS + timestamp embedded",
              },
              {
                feature: "Training & support",
                bad: "Self-service docs",
                good: "In-person site training",
              },
            ].map((row, i) => (
              <tr
                key={i}
                className="border-b border-gray-200 last:border-0 hover:bg-white transition-colors"
              >
                <td className="p-4 text-[#233042] font-medium">
                  {row.feature}
                </td>
                <td className="p-4 text-center text-gray-400">
                  <div className="flex items-center justify-center gap-2">
                    <X size={14} className="text-gray-300" /> {row.bad}
                  </div>
                </td>
                <td className="p-4 text-center text-green-600 font-medium">
                  <div className="flex items-center justify-center gap-2">
                    <Check size={14} className="text-green-500" /> {row.good}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

const Testimonial1 = () => (
  <section className="py-12 bg-gray-50 border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 bg-[#e9646f]/10 rounded-full flex items-center justify-center text-[#e9646f] flex-shrink-0">
          <User size={32} />
        </div>
        <div>
          <blockquote className="text-xl text-[#233042] mb-4 leading-relaxed">
            "I was sceptical. My supervisors aren't exactly tech-savvy. But they
            picked up Gather in one shift. We hit{" "}
            <strong>90% adoption within two weeks</strong> and recovered £31K in
            the first month from variations we would have missed."
          </blockquote>
          <div className="flex items-center gap-4">
            <div>
              <div className="font-medium text-[#233042]">Mark Patterson</div>
              <div className="text-sm text-gray-500">Site Agent, Murphy</div>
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

const SupportSection = () => (
  <section className="py-16 bg-[#233042] text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_white,_transparent_70%)] pointer-events-none opacity-10"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-medium mb-4 tracking-wide">
          We don't just deploy.{" "}
          <span className="text-[#e9646f]">We make it stick.</span>
        </h2>
        <p className="text-[#a8b9d1] text-lg max-w-2xl mx-auto font-normal">
          Adoption is everything. Every customer gets dedicated training and
          ongoing support.
        </p>
      </div>
      <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {[
          {
            icon: Presentation,
            title: "In-person site training",
            desc: "We come to your site. Train your supervisors on their actual devices.",
          },
          {
            icon: UserCheck,
            title: "Dedicated account manager",
            desc: "One person who knows your project. Not a ticket queue.",
          },
          {
            icon: Headphones,
            title: "Ongoing support",
            desc: "Phone, email, or video. We're here when you need us.",
          },
          {
            icon: TrendingUp,
            title: "Adoption monitoring",
            desc: "We track usage. If it drops, we proactively reach out.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#31415b] rounded-xl p-6 border border-[#384c6c] text-center hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="w-12 h-12 bg-[#e9646f] rounded-xl flex items-center justify-center text-white mb-4 mx-auto">
              <item.icon size={24} />
            </div>
            <h3 className="font-medium text-white mb-2 text-sm">
              {item.title}
            </h3>
            <p className="text-[#a8b9d1] text-xs">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WalkthroughSection = () => {
  return (
    <section className="py-20 bg-white overflow-hidden border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-medium text-[#233042] mb-6 tracking-wide">
            What a shift record looks like
          </h2>
          <p className="text-lg text-gray-500 max-w-3xl mx-auto font-normal">
            8 steps. Under 5 minutes. Up to 64% pre-filled from yesterday's
            data, your programme, and weather APIs.
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          {/* Step 1: Open Shift */}
          <WalkthroughStep
            stepNumber={1}
            title="Open the shift"
            badge="PRE-FILLED"
            description="Date, location, and weather are pre-filled. Weather pulls from Met Office API based on your site coordinates."
            isLeftAligned={false}
          >
            <div className="space-y-2">
              <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                <div className="text-[10px] text-green-600 mb-0.5">Date</div>
                <div className="text-sm font-medium text-[#233042]">
                  Friday, 29 Nov 2025
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                <div className="text-[10px] text-green-600 mb-0.5">
                  Location
                </div>
                <div className="text-sm font-medium text-[#233042]">
                  HS2 Euston Approaches
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-3 border border-green-200 flex justify-between items-center">
                <div>
                  <div className="text-[10px] text-green-600 mb-0.5">
                    Weather
                  </div>
                  <div className="text-sm font-medium text-[#233042]">
                    12°C, Overcast
                  </div>
                </div>
                <span className="text-[8px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                  Met Office
                </span>
              </div>
            </div>
          </WalkthroughStep>

          {/* Step 2: Labour */}
          <WalkthroughStep
            stepNumber={2}
            title="Confirm labour"
            badge="PRE-FILLED"
            description="Yesterday's team is pre-loaded. Tap +/- to adjust headcount. Subcontractors shown separately."
            isLeftAligned={true}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                <div>
                  <div className="text-sm font-medium text-[#233042]">
                    Groundworkers
                  </div>
                  <div className="text-[10px] text-gray-400">Direct</div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-6 h-6 rounded bg-gray-200 text-gray-500 flex items-center justify-center text-xs">
                    -
                  </button>
                  <span className="text-sm font-medium text-[#233042] w-6 text-center">
                    6
                  </span>
                  <button className="w-6 h-6 rounded bg-[#e9646f] text-white flex items-center justify-center text-xs">
                    +
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                <div>
                  <div className="text-sm font-medium text-[#233042]">
                    Steel Fixers
                  </div>
                  <div className="text-[10px] text-gray-400">Sub: RJB</div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="w-6 h-6 rounded bg-gray-200 text-gray-500 flex items-center justify-center text-xs">
                    -
                  </button>
                  <span className="text-sm font-medium text-[#233042] w-6 text-center">
                    4
                  </span>
                  <button className="w-6 h-6 rounded bg-[#e9646f] text-white flex items-center justify-center text-xs">
                    +
                  </button>
                </div>
              </div>
            </div>
          </WalkthroughStep>

          {/* Step 3: Plant */}
          <WalkthroughStep
            stepNumber={3}
            title="Confirm plant"
            badge="PRE-FILLED"
            description="Equipment list pulled from hire schedules. Enter hours worked. Flag any standing time."
            isLeftAligned={false}
          >
            <div className="space-y-2">
              <div className="bg-gray-50 rounded-lg p-2">
                <div className="text-sm font-medium text-[#233042] mb-2">
                  20T Excavator
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <div className="text-[10px] text-gray-400">Hours</div>
                    <div className="bg-white border border-gray-200 rounded px-2 py-1 text-xs text-[#233042]">
                      8.5
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] text-gray-400">Standing</div>
                    <div className="bg-white border border-gray-200 rounded px-2 py-1 text-xs text-gray-400">
                      0
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </WalkthroughStep>

          {/* Step 4: Progress */}
          <WalkthroughStep
            stepNumber={4}
            title="Log progress"
            description="Activities from your WBS. Enter quantities completed. Feeds directly into your CVR without re-keying."
            isLeftAligned={true}
          >
            <div className="bg-gray-50 rounded-lg p-3">
              <div className="text-[10px] text-gray-400 mb-1">
                1.2.3 Excavation Zone B
              </div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1">
                  <div className="bg-white border border-gray-200 rounded px-2 py-1 text-xs text-[#233042] font-medium">
                    145
                  </div>
                  <span className="text-[10px] text-gray-400">m³</span>
                </div>
                <span className="text-sm font-medium text-green-600">68%</span>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full w-[68%]"></div>
              </div>
            </div>
          </WalkthroughStep>

          {/* Step 5: Events */}
          <WalkthroughStep
            stepNumber={5}
            title="Record events & delays"
            description="Anything that affected the shift. Voice entry means detailed notes without typing. Flagged for CE review."
            isLeftAligned={false}
          >
            <div className="bg-yellow-50 rounded-lg p-3 border border-yellow-200 mb-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] bg-yellow-400 text-white px-1.5 py-0.5 rounded font-medium">
                  DELAY
                </span>
                <span className="text-[10px] text-gray-400">09:15</span>
              </div>
              <p className="text-xs text-[#233042]">
                Late access to Zone C. Client works overran by 2 hours.
              </p>
              <div className="flex items-center gap-1 text-[10px] text-gray-400 mt-1">
                <div className="text-[#e9646f]">
                  <Keyboard size={10} />
                </div>
                <span>Via voice</span>
              </div>
            </div>
            <div className="bg-[#233042] rounded-lg p-3 text-center cursor-pointer hover:bg-[#31415b] transition-colors">
              <div className="w-10 h-10 bg-[#e9646f] rounded-full flex items-center justify-center mx-auto mb-1">
                <Keyboard size={16} className="text-white" />
              </div>
              <div className="text-white text-[10px]">Tap to add</div>
            </div>
          </WalkthroughStep>

          {/* Step 6: Photos */}
          <WalkthroughStep
            stepNumber={6}
            title="Add photos"
            description="GPS coordinates and timestamp embedded automatically. Photos that stand up as evidence in disputes."
            isLeftAligned={true}
          >
            <div className="grid grid-cols-3 gap-2 mb-2">
              <div className="aspect-square bg-gray-200 rounded-lg relative overflow-hidden group-hover:scale-105 transition-transform">
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-1">
                  <div className="text-white text-[7px] flex items-center">
                    <MapPin size={6} className="mr-0.5" />
                    51.52, -0.12
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-gray-200 rounded-lg relative overflow-hidden group-hover:scale-105 transition-transform">
                <div className="absolute bottom-0 left-0 right-0 bg-black/50 p-1">
                  <div className="text-white text-[7px] flex items-center">
                    <MapPin size={6} className="mr-0.5" />
                    51.52, -0.12
                  </div>
                </div>
              </div>
              <div className="aspect-square bg-[#e9646f]/10 rounded-lg border-2 border-dashed border-[#e9646f] flex items-center justify-center cursor-pointer">
                <Plus size={14} className="text-[#e9646f]" />
              </div>
            </div>
            <div className="bg-green-50 rounded p-2 border border-green-200">
              <div className="text-[10px] text-green-600 flex items-center">
                <Shield size={10} className="mr-1" />
                GPS + timestamp auto-embedded
              </div>
            </div>
          </WalkthroughStep>

          {/* Step 7: Allocation */}
          <WalkthroughStep
            stepNumber={7}
            title="Allocate resources"
            description="Assign labour and plant to specific activities. Precise costing data derived automatically without the spreadsheet headache."
            isLeftAligned={false}
          >
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <div className="text-[10px] text-gray-400 mb-2">
                1.2.3 Excavation Zone B
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white p-2 rounded border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center text-blue-600">
                      <User size={12} />
                    </div>
                    <span className="text-xs font-medium text-[#233042]">
                      Groundworkers
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#233042] bg-gray-100 px-1.5 rounded">
                    3
                  </span>
                </div>
                <div className="flex items-center justify-between bg-white p-2 rounded border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-orange-100 rounded flex items-center justify-center text-orange-600">
                      <Truck size={12} />
                    </div>
                    <span className="text-xs font-medium text-[#233042]">
                      20T Excavator
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#233042] bg-gray-100 px-1.5 rounded">
                    1
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-2 text-center">
              <span className="text-[9px] text-gray-400 uppercase tracking-wide">
                Drag resources to allocate
              </span>
            </div>
          </WalkthroughStep>

          {/* Step 8: Submit */}
          <WalkthroughStep
            stepNumber={8}
            title="Review & submit"
            description="Quick summary of everything captured. Works offline too — data queues and syncs automatically."
            isLeftAligned={true}
          >
            <div className="space-y-1 mb-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Labour</span>
                <span className="text-[#233042]">12 workers</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Plant</span>
                <span className="text-[#233042]">4 items</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Progress</span>
                <span className="text-[#233042]">2 activities</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Events</span>
                <span className="text-yellow-600">1 delay</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Photos</span>
                <span className="text-[#233042]">4 attached</span>
              </div>
            </div>
            <div className="bg-gray-50 rounded p-2 mb-3 text-center">
              <span className="text-[10px] text-gray-500">Total time: </span>
              <span className="text-xs font-medium text-[#233042]">
                4 min 32 sec
              </span>
            </div>
            <button className="w-full bg-green-500 text-white text-xs py-2.5 rounded font-medium flex items-center justify-center gap-1 hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              <Check size={12} /> Submit
            </button>
          </WalkthroughStep>
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-[#e9646f] hover:bg-[#233042] text-white px-6 py-3 rounded font-medium transition-all shadow-lg transform hover:-translate-y-1"
          >
            <Play size={18} />
            Try Interactive Demo
          </a>
        </div>
      </div>
    </section>
  );
};

const Testimonial2 = () => (
  <section className="py-12 bg-gray-50 border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-500 flex-shrink-0">
          <User size={32} />
        </div>
        <div>
          <blockquote className="text-xl text-[#233042] mb-4 leading-relaxed">
            "The photo metadata saved us <strong>£47K in adjudication</strong>.
            The other side claimed the obstruction wasn't there when we said it
            was. Our GPS-tagged photos proved exactly when and where. Case
            closed."
          </blockquote>
          <div className="flex items-center gap-4">
            <div>
              <div className="font-medium text-[#233042]">Rachel Thompson</div>
              <div className="text-sm text-gray-500">
                Senior QS, Balfour Beatty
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

const TriggersSection = () => (
  <section className="py-20 bg-[#233042] relative overflow-hidden border-t border-[#31415b]">
    {/* Decorative background elements to add depth */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-[#f8bb53]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#e9646f]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

    <div className="max-w-7xl mx-auto px-4 relative z-10">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-[#f8bb53]/20 text-[#f8bb53] px-4 py-1.5 rounded-full text-xs font-bold tracking-wider mb-6 border border-[#f8bb53]/30 uppercase">
          <Zap size={12} />
          Commercial Intelligence
        </div>
        <h2 className="text-3xl md:text-5xl font-medium text-white mb-6 tracking-wide leading-tight">
          Don't let <span className="text-[#f8bb53]">revenue</span> leak through
          the cracks.
        </h2>
        <p className="text-[#a8b9d1] text-lg font-light leading-relaxed">
          Compensation events start as small site instructions or minor delays.
          Gather captures these triggers digitally at the source, ensuring you
          have the evidence to get paid.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {[
          {
            icon: ClipboardList,
            color: "text-[#e9646f]",
            bg: "bg-[#e9646f]/10",
            border: "border-[#e9646f]/20",
            title: "Daywork Sheets",
            desc: "Labour, plant, and material allocations captured instantly with photo evidence. No more lost paper sheets.",
          },
          {
            icon: MailOpen,
            color: "text-[#f8bb53]",
            bg: "bg-[#f8bb53]/10",
            border: "border-[#f8bb53]/20",
            title: "PM Instructions",
            desc: "Verbal site instructions recorded, timestamped, and GPS-tagged. Linked directly to the schedule.",
          },
          {
            icon: TriangleAlert,
            color: "text-white",
            bg: "bg-white/10",
            border: "border-white/20",
            title: "Delays & Events",
            desc: "Unexpected stops flagged automatically for CE review by our AI Agent before they become disputes.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className={`group bg-[#31415b]/50 backdrop-blur-sm rounded-2xl p-8 border ${item.border} hover:bg-[#31415b] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
          >
            <div
              className={`w-14 h-14 ${item.bg} rounded-xl flex items-center justify-center ${item.color} text-2xl mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300`}
            >
              <item.icon size={28} />
            </div>
            <h3 className="font-medium text-white mb-3 text-xl tracking-wide">
              {item.title}
            </h3>
            <p className="text-[#a8b9d1] text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonial3 = () => (
  <section className="py-12 bg-gray-50 border-b border-gray-200">
    <div className="max-w-4xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
          <User size={32} />
        </div>
        <div>
          <blockquote className="text-xl text-[#233042] mb-4 leading-relaxed">
            "As a subcontractor, we can't afford to lose variations. Gather paid
            for itself in the first month. We{" "}
            <strong>recovered £23K on a single CE</strong> that we would have
            missed with paper records."
          </blockquote>
          <div className="flex items-center gap-4">
            <div>
              <div className="font-medium text-[#233042]">David Clarke</div>
              <div className="text-sm text-gray-500">
                Commercial Director, Dyer & Butler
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

const PlatformStory = () => {
  return (
    <section className="py-16 bg-white border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium text-[#233042] mb-4 tracking-wide">
            Where your records go next
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Data flows automatically to the rest of the platform. No re-entry.
          </p>
        </div>

        {/* Desktop Flow (Grid + SVG Connectors) */}
        <div className="hidden md:grid grid-cols-12 gap-8 items-center max-w-5xl mx-auto relative mb-20">
          {/* SVG Connector Layer */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
            style={{ overflow: "visible" }}
          >
            {/* Path from Plan to Record */}
            <path
              d="M180 60 C 250 60, 250 60, 360 60"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            {/* Path from Record to Report (Upper Branch) */}
            <path
              d="M560 60 C 620 60, 620 20, 680 20"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            {/* Path from Record to AI Agent (Lower Branch) */}
            <path
              d="M560 60 C 620 60, 620 100, 680 100"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
          </svg>

          {/* Col 1: Plan */}
          <div className="col-span-3 z-10">
            <div className="group bg-gray-50 rounded-xl p-5 border border-gray-200 hover:border-[#233042]/50 hover:shadow-lg transition-all text-center h-full flex flex-col justify-center">
              <div className="w-10 h-10 bg-[#a8b9d1]/20 rounded-lg flex items-center justify-center text-[#233042] text-lg mb-2 mx-auto group-hover:scale-110 transition-transform">
                <Network size={20} />
              </div>
              <h3 className="font-medium text-[#233042] text-sm">Plan</h3>
              <p className="text-[10px] text-gray-400 mt-1">
                Programme & Budget Import
              </p>
            </div>
          </div>

          {/* Col 2: Record (Center) */}
          <div className="col-span-4 z-10 flex justify-center">
            <div className="bg-[#e9646f]/5 rounded-xl p-6 border-2 border-[#e9646f] text-center shadow-lg relative w-full max-w-[220px]">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#e9646f] text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                You Are Here
              </div>
              <div className="w-12 h-12 bg-[#e9646f] rounded-lg flex items-center justify-center text-white text-xl mb-3 mx-auto shadow-md">
                <ClipboardCheck size={24} />
              </div>
              <h3 className="font-medium text-[#d64d58] text-base">Record</h3>
              <p className="text-[10px] text-[#e9646f] mt-1 font-medium">
                Site Capture & Auto-filled Context
              </p>
            </div>
          </div>

          {/* Col 3: Report & AI (Stacked) */}
          <div className="col-span-5 z-10 space-y-4">
            {/* Top Branch */}
            <div className="group bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-[#e9646f]/50 hover:shadow-lg transition-all flex items-center gap-4">
              <div className="w-10 h-10 bg-[#e9646f]/10 rounded-lg flex items-center justify-center text-[#e9646f] group-hover:scale-110 transition-transform flex-shrink-0">
                <BarChart size={20} />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-[#233042] text-sm">Report</h3>
                <p className="text-[10px] text-gray-400">Productivity & CVR</p>
              </div>
            </div>

            {/* Bottom Branch */}
            <div className="group bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-yellow-400/50 hover:shadow-lg transition-all flex items-center gap-4">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600 group-hover:scale-110 transition-transform flex-shrink-0">
                <Bot size={20} />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-[#233042] text-sm">AI Agent</h3>
                <p className="text-[10px] text-gray-400">
                  Automatic CE detection
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Timeline Layout */}
        <div className="md:hidden max-w-sm mx-auto relative pl-8 space-y-8 mb-16">
          {/* Vertical Line */}
          <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-gray-200 border-l border-dashed border-gray-300"></div>

          <div className="relative">
            <div className="absolute -left-[29px] w-6 h-6 bg-gray-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h3 className="font-medium text-[#233042] text-sm">Plan</h3>
              <p className="text-[10px] text-gray-400">
                Programme & Budget Import
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-[29px] w-6 h-6 bg-[#e9646f] rounded-full border-2 border-white shadow-md flex items-center justify-center z-10">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div className="bg-[#e9646f]/5 rounded-xl p-4 border border-[#e9646f]">
              <h3 className="font-medium text-[#d64d58] text-sm">Record</h3>
              <p className="text-[10px] text-[#e9646f]">
                Site Capture & Auto-filled Context
              </p>
            </div>
          </div>

          <div className="relative space-y-3">
            <div className="absolute -left-[29px] w-6 h-6 bg-gray-100 rounded-full border-2 border-white shadow-sm flex items-center justify-center z-10 top-0">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h3 className="font-medium text-[#233042] text-sm">Report</h3>
              <p className="text-[10px] text-gray-400">Productivity & CVR</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <h3 className="font-medium text-[#233042] text-sm">AI Agent</h3>
              <p className="text-[10px] text-gray-400">
                Automatic CE detection
              </p>
            </div>
          </div>
        </div>

        {/* Integrations - Using SVG placeholders to look like logos */}
        <div className="max-w-3xl mx-auto text-center mt-10">
          <p className="text-gray-400 text-sm mb-6">
            Integrates with your existing tools
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {/* CEMAR-like */}
            <div
              className="flex items-center gap-2 group cursor-default"
              title="CEMAR"
            >
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-[8px]">
                C
              </div>
              <span className="font-bold text-gray-600 group-hover:text-blue-600 transition-colors">
                CEMAR
              </span>
            </div>

            {/* Sypro-like */}
            <div
              className="flex items-center gap-2 group cursor-default"
              title="Sypro"
            >
              <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-[8px]">
                S
              </div>
              <span className="font-bold text-gray-600 group-hover:text-green-600 transition-colors">
                SYPRO
              </span>
            </div>

            {/* Procore-like */}
            <div
              className="flex items-center gap-2 group cursor-default"
              title="Procore"
            >
              <div className="w-6 h-6 bg-[#f36b24] rounded flex items-center justify-center text-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4"
                >
                  <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.8l6 3v6.4l-6 3-6-3V7.8l6-3z" />
                </svg>
              </div>
              <span className="font-bold text-gray-600 group-hover:text-[#f36b24] transition-colors">
                PROCORE
              </span>
            </div>

            {/* PowerBI-like */}
            <div
              className="flex items-center gap-2 group cursor-default"
              title="Power BI"
            >
              <div className="w-6 h-6 flex items-end justify-center gap-[2px] pb-1 bg-gray-100 rounded group-hover:bg-[#f2c811] transition-colors">
                <div className="w-1 h-2 bg-gray-400 group-hover:bg-black/50"></div>
                <div className="w-1 h-3 bg-gray-500 group-hover:bg-black/60"></div>
                <div className="w-1 h-4 bg-gray-600 group-hover:bg-black/80"></div>
              </div>
              <span className="font-bold text-gray-600 group-hover:text-[#f2c811] transition-colors">
                Power BI
              </span>
            </div>

            {/* Excel-like */}
            <div
              className="flex items-center gap-2 group cursor-default"
              title="Excel"
            >
              <div className="w-6 h-6 bg-[#1d6f42] rounded flex items-center justify-center text-white font-bold text-[10px]">
                X
              </div>
              <span className="font-bold text-gray-600 group-hover:text-[#1d6f42] transition-colors">
                Excel
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    {
      q: "What if my supervisors resist the change?",
      a: "This is why we do in-person training. Resistance usually comes from bad experiences with other apps. Once they see voice entry and how quick it is, they come around. Most teams hit 90%+ adoption within two weeks.",
    },
    {
      q: "How does offline sync work?",
      a: "Everything is stored locally first. The app works for days without connection. When signal returns, data uploads automatically. No manual action needed.",
    },
    {
      q: "Can we customise what gets captured?",
      a: "Yes. During setup, we configure your labour trades, plant categories, WBS structure, and custom fields. Different projects can have different configurations.",
    },
    {
      q: "How do we get data out?",
      a: "Export to Excel or PDF. API access for custom integrations. Data flows automatically to CEMAR, Sypro, and Power BI.",
    },
    {
      q: "Is the data secure?",
      a: "ISO 27001 certified with UK data residency. Encrypted in transit and at rest. Role-based access and full audit logging.",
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
                aria-expanded={openIndex === i}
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
        Ready to see it in action?
      </h2>
      <p className="text-[#a8b9d1] text-lg mb-10 font-normal max-w-2xl mx-auto">
        Book a demo and we'll show you exactly how Gather works for your
        projects. No slides. Just the product.
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
        <a
          href="#"
          className="bg-[#e9646f] hover:bg-[#d64d58] text-white px-10 py-5 rounded font-medium text-lg shadow-xl transition-all tracking-wide transform hover:-translate-y-1"
        >
          Book a Demo
        </a>
        <a
          href="#"
          className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-10 py-5 rounded font-medium text-lg hover:bg-white/20 transition-all tracking-wide flex items-center justify-center gap-2"
        >
          <Play size={20} /> Try Interactive Demo
        </a>
      </div>

      <div className="flex flex-wrap justify-center gap-6 text-[#a8b9d1] text-xs">
        <span className="flex items-center gap-1">
          <Smartphone size={14} /> iOS & Android
        </span>
        <span className="flex items-center gap-1">
          <WifiOff size={14} /> Works Offline
        </span>
        <span className="flex items-center gap-1">
          <Presentation size={14} /> In-person Training
        </span>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white py-12 border-t border-gray-200">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-[#233042] rounded-lg flex items-center justify-center text-white shadow-sm">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            ></path>
          </svg>
        </div>
        <span className="font-medium text-[#233042] text-lg tracking-wide">
          gather
        </span>
      </div>

      <div className="flex gap-8 text-sm font-medium text-gray-500">
        <a href="#" className="hover:text-[#e9646f] transition-colors">
          Privacy
        </a>
        <a href="#" className="hover:text-[#e9646f] transition-colors">
          Terms
        </a>
        <a href="#" className="hover:text-[#e9646f] transition-colors">
          Security
        </a>
      </div>

      <div className="text-gray-400 text-xs">
        &copy; 2024 Gather Insights. London • Manchester.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-sans text-[#233042] antialiased overflow-x-hidden bg-gray-100 selection:bg-[#e9646f]/30 selection:text-[#233042]">
      <CustomStyles />
      <Nav />
      <Hero />
      <ProblemSection />
      <ComparisonTable />
      <Testimonial1 />
      <SupportSection />
      <WalkthroughSection />
      <Testimonial2 />
      <TriggersSection />
      <Testimonial3 />
      <PlatformStory />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
