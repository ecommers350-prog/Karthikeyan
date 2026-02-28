import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import {
  ChevronDown,
  VideoIcon,
  BookOpen,
  HeartHandshake,
  HistoryIcon,
  BookOpenIcon,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  PieChart,
  Wallet,
  Brain,
  ActivityIcon,
} from "lucide-react";
import { Activity, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user } = useUser();
  const { openSignIn, openSignUp } = useClerk();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const links = [
    { name: "Home", href: "/" },
    {
      name: "Courses",
      subLinks: [
                {
                name: "Stock Market Basics",
                href: "/courses/stock-market-basics",
                icon: BookOpenIcon,
                description: "Learn stock market fundamentals in simple Tamil"
                },
                {
                name: "Technical Analysis Mastery",
                href: "/courses/technical-analysis",
                icon: BarChart3,
                description: "Master chart patterns, indicators & entry strategies"
                },
                {
                name: "Long-Term Investment Strategy",
                href: "/courses/long-term-investing",
                icon: TrendingUp,
                description: "Build wealth through disciplined long-term investing"
                },
                {
                name: "Risk Management & Capital Protection",
                href: "/courses/risk-management",
                icon: ShieldCheck,
                description: "Protect your capital using proven risk techniques"
                },
                {
                name: "Portfolio Building Blueprint",
                href: "/courses/portfolio-building",
                icon: PieChart,
                description: "Design a balanced and diversified investment portfolio"
                },
                {
                name: "Intraday & Swing Trading",
                href: "/courses/trading-strategies",
                icon: ActivityIcon,
                description: "Short-term trading strategies with real examples"
                },
                {
                name: "Passive Income Strategies",
                href: "/courses/passive-income",
                icon: Wallet,
                description: "Generate steady income through smart investments"
                },
                {
                name: "Money Mindset & Financial Discipline",
                href: "/courses/money-mindset",
                icon: Brain,
                description: "Develop the right mindset for financial freedom"
                }
      ],
    },
    { name: "Community", href: "/community" },
    { name: "About", href: "/about" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 flex w-full items-center justify-between bg-white/50 px-4 py-3.5 backdrop-blur-md md:px-16 lg:px-24">
        
        {/* Logo */}
        <Link to="/">
          <img src="/assets/logo.svg" alt="logo" className="h-8.5 w-auto" width={205} height={48} />
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center space-x-7 text-gray-700 md:flex">
          {links.map((link) =>
            link.subLinks ? (
              <div
                key={link.name}
                className="group relative"
                onMouseEnter={() => setOpenDropdown(link.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex cursor-pointer items-center gap-1 hover:text-black">
                  {link.name}
                  <ChevronDown
                    className={`mt-px size-4 transition-transform duration-200 ${
                      openDropdown === link.name ? "rotate-180" : ""
                    }`}
                  />
                </div>

                <div
                  className={`absolute top-6 left-0 z-40 w-lg rounded-md border border-gray-100 bg-white p-3 shadow-lg transition-all duration-200 ease-in-out ${
                    openDropdown === link.name
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  <p>Explore our AI tools</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {link.subLinks.map((sub) => (
                      <Link
                        to={sub.href}
                        key={sub.name}
                        className="group/link flex items-center gap-2 rounded-md p-2 transition hover:bg-gray-100"
                      >
                        <div className="w-max rounded-md btn p-2">
                          <sub.icon className="size-4.5 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{sub.name}</p>
                          <p className="font-light text-gray-400">
                            {sub.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className="transition hover:text-black"
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* Desktop Auth Section */}
        {!user ? (
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={openSignIn}
              className="rounded-full btn px-8 py-2.5 font-medium text-white transition hover:opacity-90"
            >
              Sign in
            </button>

            <button
              onClick={openSignUp}
              className="rounded-full border border-gray-800 px-8 py-2.5 font-medium text-gray-800 transition hover:bg-gray-800 hover:text-white"
            >
              Login
            </button>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => navigate("/plans")}
              className="text-gray-700 hover:text-black"
            >
              Plans
            </button>

            <UserButton>
                    <UserButton.MenuItems>
                        <UserButton.Action label="History" labelIcon={<HistoryIcon size={14} />} onClick={()=> navigate('/history')} />
                    </UserButton.MenuItems>
            </UserButton>
          </div>
        )}
        <div
        className={`rounded-full  px-8 py-2.5 font-medium text-white transition hover:opacity-90 md:hidden`}
      >
        {!user ? (
          <>
            <button
              onClick={() => {
                setIsOpen(false);
                openSignIn();
              }}
              className="rounded-full btn px-8 py-2.5 font-medium text-white"
            >
              Sign in
            </button>
          </>
        ) : (
            <div className="flex gap-2">
                <UserButton>
                    <UserButton.MenuItems>
                        <UserButton.Action label="Courses" labelIcon={<BookOpen size={14} />} onClick={()=> navigate('/courses')} />
                    </UserButton.MenuItems>
                    <UserButton.MenuItems>
                        <UserButton.Action label="Free Seminar" labelIcon={<VideoIcon size={14} />} onClick={()=> navigate('/free-seminar')} />
                    </UserButton.MenuItems>
                    <UserButton.MenuItems>
                        <UserButton.Action label="Commenity" labelIcon={<HeartHandshake size={14} />} onClick={()=> navigate('/community')} />
                    </UserButton.MenuItems>
                    <UserButton.MenuItems>
                        <UserButton.Action label="History" labelIcon={<HistoryIcon size={14} />} onClick={()=> navigate('/history')} />
                    </UserButton.MenuItems>
                </UserButton> 
            </div>
          
        )}
      </div>
        
      </nav>

      {/* Mobile Menu */}

    </>
  );
}