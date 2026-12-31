
"use client";

import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  ShieldCheck,
  WalletCards,
  Sparkles,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [credentialsError, setCredentialsError] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const savedEmail = localStorage.getItem("savedEmail");

    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const emailPattern = /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  function handlelogin(e) {
    if (e.target.name === "loginEmail") {
      setEmail(e.target.value);
      setEmailError("");
      setCredentialsError("");
    }

    if (e.target.name === "loginPassword") {
      setPassword(e.target.value);
      setPasswordError("");
      setCredentialsError("");
    }
  }

  async function handleLoginSubmit() {
    let isValid = true;

    setEmailError("");
    setPasswordError("");
    setCredentialsError("");

    const trimmedEmail = email.trim();

    if (trimmedEmail === "") {
      setEmailError("Email is required");
      isValid = false;
    } else if (!emailPattern.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address");
      isValid = false;
    }

    if (password === "") {
      setPasswordError("Password is required");
      isValid = false;
    } else if (!passwordPattern.test(password)) {
      setPasswordError(
        "Password must contain at least 8 characters, including uppercase, lowercase, number and special character."
      );
      isValid = false;
    }

    if (!isValid) return;

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (
          data.message === "Email invalid" ||
          data.message === "You're not our user."
        ) {
          setCredentialsError("You're not our user.");
        } else if (
          data.message === "Password invalid" ||
          data.message === "Incorrect password."
        ) {
          setCredentialsError("Incorrect password.");
        } else {
          setCredentialsError(data.message || "Login failed. Please try again.");
        }
        return;
      }

      if (rememberMe) {
        localStorage.setItem("savedEmail", email.trim());
      } else {
        localStorage.removeItem("savedEmail");
      }

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("isLoggedIn", "true");

      router.push("/dashboard");
    } catch (error) {
      setCredentialsError("Unable to connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FFFBF7] flex items-center justify-center px-3 py-6 sm:px-5 sm:py-10">

      <div className="absolute -top-32 -left-32 w-64 h-64 sm:w-96 sm:h-96 rounded-full bg-[#FDBA74]/25 blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute -bottom-40 -right-24 w-72 h-72 sm:w-[450px] sm:h-[450px] rounded-full bg-[#F97316]/15 blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute top-[15%] right-[12%] w-20 h-20 rounded-full border border-[#FDBA74]/50 animate-float pointer-events-none" />
      <div className="absolute bottom-[15%] left-[10%] w-14 h-14 rounded-full bg-[#FED7AA]/40 animate-float animation-delay-300 pointer-events-none" />
      <div className="absolute top-[35%] left-[8%] w-3 h-3 rounded-full bg-[#F97316] animate-ping pointer-events-none" />

      <section className="relative z-10 w-full max-w-[1050px] grid grid-cols-1 md:grid-cols-2 bg-white/80 backdrop-blur-xl border border-[#F3E5D9] rounded-2xl sm:rounded-[28px] shadow-[0_25px_80px_rgba(135,59,22,0.12)] overflow-hidden animate-scale-in">

        <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#873B16] via-[#9A3412] to-[#632B12] p-7 lg:p-10 text-white min-w-0">

          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/10" />
          <div className="absolute top-20 -right-10 w-48 h-48 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-[#F97316]/20 blur-2xl" />

          <div className="relative z-10 animate-slide-left">

            <div className="flex items-center gap-3 mb-10 lg:mb-16">
              <div className="w-11 h-11 lg:w-12 lg:h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center backdrop-blur-md shrink-0">
                <WalletCards size={25} />
              </div>

              <div>
                <h1 className="font-heading text-xl font-bold tracking-wide">
                  VESPERA
                </h1>
                <p className="text-[10px] tracking-[3px] text-orange-100">
                  USER PORTAL
                </p>
              </div>
            </div>

            <div className="max-w-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1.5 text-xs text-orange-100 mb-5">
                <Sparkles size={13} />
                Your finances, simplified
              </span>

              <h2 className="font-heading text-3xl lg:text-5xl font-bold leading-tight">
                Manage your money.
                <span className="block text-[#FDBA74] mt-2">
                  Own your future.
                </span>
              </h2>

              <p className="text-sm text-orange-100/80 leading-7 mt-5">
                A smarter way to manage your wallet, track transactions and stay connected with your financial activities.
              </p>
            </div>

          </div>

          <div className="relative z-10 space-y-4 animate-slide-left animation-delay-300 mt-10 md:mt-12">

            <div className="flex items-center gap-3 bg-white/10 border border-white/10 rounded-xl p-4 backdrop-blur-md hover:bg-white/15 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold">Secure access</p>
                <p className="text-xs text-orange-100/70">
                  Your portal, protected.
                </p>
              </div>
            </div>

            <p className="text-xs text-orange-100/60">
              © 2026 Vespera User Portal
            </p>

          </div>

        </div>

        <div className="p-5 sm:p-8 lg:p-12 animate-fade-up min-w-0">

          <div className="flex items-center gap-3 mb-7 sm:mb-9 md:hidden">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#873B16] to-[#C2410C] text-white flex items-center justify-center shadow-lg shrink-0">
              <WalletCards size={23} />
            </div>

            <div>
              <h1 className="font-heading text-lg font-bold text-[#873B16]">
                VESPERA
              </h1>
              <p className="text-[9px] tracking-[2px] text-[#A17B66]">
                USER PORTAL
              </p>
            </div>
          </div>

          <div className="mb-6 sm:mb-8">

            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FFF0E2] text-[#C2410C] flex items-center justify-center mb-4 sm:mb-5 animate-float">
              <LockKeyhole size={23} />
            </div>

            <p className="text-xs font-semibold tracking-[2px] text-[#C2410C] uppercase mb-2">
              Welcome back
            </p>

            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#873B16]">
              Sign in to your
              <span className="block">account.</span>
            </h2>

            {showMessage && (
              <p className="font-body text-sm text-red-500 mt-3 leading-6 border border-red-500 p-3 rounded-2xl">
                Enter your credentials to access your dashboard, wallet and support desk.
              </p>
            )}

          </div>

          {credentialsError && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-5 animate-fade-up">
              {credentialsError}
            </p>
          )}

          <div className="mb-5">

            <label className="font-body text-sm font-semibold text-[#873B16]">
              Email address
            </label>

            <input
              type="text"
              name="loginEmail"
              value={email}
              onChange={handlelogin}
              autoComplete="off"
              placeholder="Enter your email"
              className={`w-full min-w-0 bg-[#FFFBF7] border ${emailError ? "border-red-400" : "border-[#F3E5D9]"} rounded-xl px-4 py-3.5 mt-2 text-sm text-[#873B16] placeholder:text-[#C4A998] outline-none focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/10 focus:bg-white transition-all duration-300`}
            />

            {emailError && (
              <p className="text-red-600 text-xs mt-2 animate-fade-up">
                {emailError}
              </p>
            )}

          </div>

          <div className="mb-5">

            <label className="font-body text-sm font-semibold text-[#873B16]">
              Password
            </label>

            <div className="relative mt-2">

              <input
                type={show ? "text" : "password"}
                name="loginPassword"
                value={password}
                placeholder="Enter your password"
                onChange={handlelogin}
                autoComplete="new-password"
                className={`w-full min-w-0 bg-[#FFFBF7] border ${passwordError ? "border-red-400" : "border-[#F3E5D9]"} rounded-xl px-4 py-3.5 pr-12 text-sm text-[#873B16] placeholder:text-[#C4A998] outline-none focus:border-[#F97316] focus:ring-4 focus:ring-[#F97316]/10 focus:bg-white transition-all duration-300`}
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg text-[#A17B66] hover:text-[#C2410C] hover:bg-[#FFF0E2] transition-all duration-200"
              >
                {show ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>

            </div>

            {passwordError && (
              <p className="text-red-600 text-xs mt-2 animate-fade-up">
                {passwordError}
              </p>
            )}

          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-7 text-sm">

            <label className="flex items-center gap-2 text-[#9A5B3B] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#F97316] w-4 h-4 cursor-pointer"
              />
              Remember me
            </label>

            <a
              href="#"
              className="text-[#C2410C] font-semibold hover:text-[#873B16] hover:underline transition-colors duration-200"
            >
              Forgot password?
            </a>

          </div>

          <button
            type="button"
            onClick={handleLoginSubmit}
            disabled={loading}
            className="group relative overflow-hidden w-full bg-gradient-to-r from-[#873B16] via-[#C2410C] to-[#F97316] text-white py-3.5 sm:py-4 rounded-xl text-sm font-semibold shadow-lg shadow-orange-900/15 hover:shadow-xl hover:shadow-orange-900/25 hover:-translate-y-1 active:translate-y-0 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >

            <span className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />

            <span className="relative flex items-center justify-center gap-2">

              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In to Portal
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}

            </span>

          </button>

          <div className="flex items-center justify-center gap-2 mt-6 sm:mt-7 text-xs text-[#A17B66] text-center">
            <ShieldCheck size={15} className="text-[#C2410C] shrink-0" />
            Secure access to your financial portal
          </div>

          <p className="text-center text-xs text-[#B08D79] mt-7 sm:mt-8 md:hidden">
            © 2026 Vespera User Portal
          </p>

        </div>

      </section>

    </main>
  );
}
