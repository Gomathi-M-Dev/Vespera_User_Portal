
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  UserRound,
  Wallet,
  Headset,
  LogOut,
  ChevronDown,
  Phone,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  ArrowLeftRight,
  Menu,
  X
} from "lucide-react";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const dropdownRef = useRef(null);

  const [isOpen, setIsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    address: "",
    photo: "",
  });

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Profile", icon: UserRound, path: "/profile" },
    { name: "Wallet", icon: Wallet, path: "/wallet" },
    { name: "Support", icon: Headset, path: "/support" },
    { name: "Deposit & Withdraw", icon: ArrowLeftRight, path: "/deposit-withdraw" }
  ];

  const currentPage =
    menuItems.find((item) => item.path === pathname)?.name || "Dashboard";

  useEffect(() => {
    async function loadProfile() {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch profile");
        }

        setProfile(data.profile);
      } catch (error) {
        console.error("Profile loading failed:", error.message);
      }
    }

    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    loadProfile();

    window.addEventListener("profileUpdated", loadProfile);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("profileUpdated", loadProfile);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("isLoggedIn");
    window.location.href = "/";
  };

  const formatDob = (dob) => {
    if (!dob) return "Not provided";
    const [year, month, day] = dob.split("-");
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="min-h-screen md:h-screen flex flex-col md:flex-row overflow-x-hidden md:overflow-hidden bg-[#FFFBF7]">

      <aside className="hidden md:flex md:w-20 lg:w-64 md:h-screen shrink-0 bg-gradient-to-b from-[#873B16] to-[#632B12] text-white flex-col shadow-xl">

        <div className="pl-3 pr-3 lg:pr-4 pt-4">
          <div className="bg-gradient-to-br from-[#A34A20] to-[#B45320] px-3 lg:px-6 py-5 lg:py-7 rounded-xl lg:rounded-tr-2xl lg:rounded-br-[32px] border border-white/10 shadow-md text-center lg:text-left">

            <h1 className="font-heading text-xl lg:text-2xl font-bold tracking-wide text-white">
              <span className="lg:hidden">V</span>
              <span className="hidden lg:inline">Vespera</span>
            </h1>

            <p className="hidden lg:block text-xs text-orange-100/90 mt-2 font-body">
              User Portal
            </p>

          </div>
        </div>

        <nav className="mt-8 lg:mt-9 space-y-3 px-2 lg:px-0">

          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.path;

            return (
              <Link
                key={item.name}
                href={item.path}
                title={item.name}
                className={`relative flex items-center justify-center lg:justify-start gap-4 lg:ml-3 pl-0 lg:pl-7 pr-0 lg:pr-5 py-3.5 text-sm font-body transition-all duration-500 ease-in-out ${isActive
                    ? "bg-[#FFFBF7] text-[#873B16] font-semibold rounded-xl lg:rounded-l-full lg:rounded-r-none shadow-md"
                    : "lg:mr-3 rounded-xl text-orange-100/80 hover:bg-white/10 hover:text-white hover:translate-x-1"
                  }`}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.4 : 1.8}
                  className="shrink-0 transition-transform duration-300"
                />

                <span className="hidden lg:inline whitespace-nowrap">
                  {item.name}
                </span>
              </Link>
            );
          })}

        </nav>

        <div className="mt-auto pb-6 px-2 lg:px-3">

          <button
            onClick={handleLogout}
            title="Logout"
            className="w-full flex items-center justify-center lg:justify-start gap-4 px-0 lg:px-5 py-3.5 rounded-xl text-sm font-body text-orange-100/80 hover:bg-white/10 hover:text-white hover:translate-x-1 transition-all duration-300"
          >
            <LogOut size={20} />
            <span className="hidden lg:inline">Logout</span>
          </button>

        </div>

      </aside>

      <div className="flex-1 min-w-0 flex flex-col md:h-screen">

        <div className="md:hidden bg-gradient-to-r from-[#873B16] to-[#632B12] text-white px-4 py-3 flex items-center justify-between shadow-md relative z-40">

          <div>
            <h1 className="font-heading text-xl font-bold">
              Vespera
            </h1>
            <p className="text-[10px] text-orange-100/90">
              User Portal
            </p>
          </div>

          <div className="flex items-center gap-2">

            <span className="text-xs text-orange-100">
              {currentPage}
            </span>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 transition-all duration-200"
            >
              <Menu size={21} />
            </button>

          </div>

        </div>

        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[100] md:hidden h-screen min-h-screen w-screen bg-[#FFFBF7] flex flex-col overflow-y-auto">

            <div className="shrink-0 bg-gradient-to-r from-[#873B16] to-[#632B12] text-white px-4 py-3 flex items-center justify-between shadow-md">

              <div>
                <h1 className="font-heading text-xl font-bold">
                  Vespera
                </h1>
                <p className="text-[10px] text-orange-100/90">
                  User Portal
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 transition-all duration-200"
              >
                <X size={22} />
              </button>

            </div>

            <div className="flex-1 flex flex-col px-4 sm:px-6 py-5">

              <p className="text-[10px] font-semibold tracking-[2px] uppercase text-[#A17B66] px-2 mb-4">
                Navigation
              </p>

              <nav className="space-y-2">

                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.path;

                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                          ? "bg-[#FFF0E2] text-[#873B16] border border-[#FED7AA] shadow-sm"
                          : "text-[#8F6B58] hover:bg-[#FFF8F2]"
                        }`}
                    >

                      <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isActive
                          ? "bg-white text-[#C2410C]"
                          : "bg-[#FFF7F0] text-[#A17B66]"
                        }`}>
                        <Icon size={20} />
                      </span>

                      <span className="flex-1">
                        {item.name}
                      </span>

                      {isActive && (
                        <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                      )}

                    </Link>
                  );
                })}

              </nav>

              <div className="mt-auto pt-5 border-t border-[#F3E5D9]">

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-3.5 rounded-xl text-sm font-semibold text-[#C2410C] hover:bg-[#FFF0E2] transition-all duration-200"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#FFF0E2] flex items-center justify-center">
                    <LogOut size={20} />
                  </span>
                  Logout
                </button>

                <p className="text-center text-[11px] text-[#B08D79] mt-5">
                  © 2026 Vespera User Portal
                </p>

              </div>

            </div>

          </div>
        )}

        <header className="relative z-20 h-16 sm:h-20 shrink-0 bg-white border-b border-[#F3E5D9] px-4 sm:px-6 lg:px-8 flex items-center justify-between shadow-sm">

          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#873B16]">
              {currentPage}
            </h2>

            <p className="text-[11px] sm:text-xs text-[#A17B66] font-body mt-1">
              Welcome back!
            </p>
          </div>

          <div className="relative" ref={dropdownRef}>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Open profile details"
              aria-expanded={isOpen}
              className={`flex items-center gap-2 p-1.5 rounded-full border transition-all duration-300 ${isOpen
                  ? "bg-[#FFF3E8] border-[#FDBA74] shadow-md"
                  : "bg-white border-transparent hover:bg-[#FFF3E8] hover:border-[#FED7AA]"
                }`}
            >

              <div
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFF0E2] text-[#F97316] bg-cover bg-center flex items-center justify-center overflow-hidden"
                style={profile.photo ? { backgroundImage: `url(${profile.photo})` } : undefined}
              >
                {!profile.photo && <UserRound size={22} />}
              </div>

              <ChevronDown
                size={15}
                className={`text-[#873B16] mr-1 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                  }`}
              />

            </button>

            {isOpen && (
              <div className="absolute top-full right-0 mt-3 w-[min(340px,calc(100vw-24px))] bg-white border border-[#F3E5D9] rounded-2xl shadow-[0_15px_45px_rgba(135,59,22,0.18)] overflow-hidden animate-scale-in">

                <div className="relative overflow-hidden bg-gradient-to-br from-[#873B16] to-[#632B12] p-5 text-white">

                  <div className="absolute -right-8 -top-10 w-32 h-32 rounded-full bg-[#FDBA74]/15 blur-xl" />

                  <div className="relative flex items-center gap-3">

                    <div
                      className="w-14 h-14 shrink-0 rounded-full border-2 border-white/40 bg-[#FFF0E2] text-[#F97316] bg-cover bg-center flex items-center justify-center overflow-hidden"
                      style={profile.photo ? { backgroundImage: `url(${profile.photo})` } : undefined}
                    >
                      {!profile.photo && <UserRound size={28} />}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-heading text-lg font-semibold truncate">
                        {profile.name || "Your Profile"}
                      </h3>

                      <p className="text-xs text-orange-100 truncate mt-1">
                        {profile.email || "Add your email address"}
                      </p>
                    </div>

                  </div>

                </div>

                <div className="p-4 space-y-3">

                  <div className="flex items-start gap-3">

                    <div className="w-8 h-8 shrink-0 rounded-lg bg-[#FFF0E2] text-[#F97316] flex items-center justify-center">
                      <Phone size={15} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] text-[#A17B66]">
                        Phone Number
                      </p>

                      <p className="text-sm font-medium text-[#873B16] break-words">
                        {profile.phone || "Not provided"}
                      </p>
                    </div>

                  </div>

                  <div className="flex items-start gap-3">

                    <div className="w-8 h-8 shrink-0 rounded-lg bg-[#FFF0E2] text-[#F97316] flex items-center justify-center">
                      <CalendarDays size={15} />
                    </div>

                    <div>
                      <p className="text-[11px] text-[#A17B66]">
                        Date of Birth
                      </p>

                      <p className="text-sm font-medium text-[#873B16]">
                        {formatDob(profile.dob)}
                      </p>
                    </div>

                  </div>

                  <div className="flex items-start gap-3">

                    <div className="w-8 h-8 shrink-0 rounded-lg bg-[#FFF0E2] text-[#F97316] flex items-center justify-center">
                      <MapPin size={15} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] text-[#A17B66]">
                        Residential Address
                      </p>

                      <p className="text-sm font-medium text-[#873B16] leading-relaxed break-words">
                        {profile.address || "Not provided"}
                      </p>
                    </div>

                  </div>

                </div>

                <div className="px-4 pb-4">

                  <Link
                    href="/profile"
                    onClick={() => setIsOpen(false)}
                    className="w-full flex items-center justify-between rounded-xl bg-[#FFF3E8] border border-[#FED7AA] px-4 py-3 text-sm font-semibold text-[#9A3412] hover:bg-[#FFE2C7] hover:border-[#F97316] transition-all duration-300"
                  >
                    View Full Profile
                    <ArrowUpRight size={17} />
                  </Link>

                </div>

              </div>
            )}

          </div>

        </header>

        <main className="flex-1 min-h-0 overflow-y-auto bg-[#FFFBF7] p-3 sm:p-5 lg:p-8">
          {children}
        </main>

      </div>

    </div>
  );
}
