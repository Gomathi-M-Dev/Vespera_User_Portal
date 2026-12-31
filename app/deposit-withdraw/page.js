
"use client";

import DashboardLayout from "../components/DashboardLayout";
import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Wallet,
} from "lucide-react";

export default function DepositWithdrawPage() {
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const [loading, setLoading] = useState("");
  const [depositMessage, setDepositMessage] = useState("");
  const [withdrawMessage, setWithdrawMessage] = useState("");

  async function handleTransaction(type) {
    const amount = type === "deposit" ? depositAmount : withdrawAmount;

    if (!/^\d+(\.\d{1,2})?$/.test(amount) || Number(amount) <= 0) {
      type === "deposit"
        ? setDepositMessage("Enter a valid amount.")
        : setWithdrawMessage("Enter a valid amount.");
      return;
    }

    setLoading(type);
    setDepositMessage("");
    setWithdrawMessage("");

    try {
      const token = sessionStorage.getItem("token");

      if (!token) {
        throw new Error("Please login again.");
      }

      const response = await fetch(
        `http://localhost:5000/api/wallet/${type}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            amount: Number(amount),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Transaction failed.");
      }

      if (type === "deposit") {
        setDepositAmount("");
        setDepositMessage(
          `Deposit successful! Updated balance: ₹${data.balance}`
        );
      } else {
        setWithdrawAmount("");
        setWithdrawMessage(
          `Withdrawal successful! Updated balance: ₹${data.balance}`
        );
      }

      window.dispatchEvent(new Event("walletUpdated"));

    } catch (error) {
      if (type === "deposit") {
        setDepositMessage(error.message);
      } else {
        setWithdrawMessage(error.message);
      }
    } finally {
      setLoading("");
    }
  }

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-[#FFFBF7] p-4 sm:p-5 md:p-6 lg:p-8 animate-dashboard w-full min-w-0">

        <div className="max-w-5xl mx-auto w-full min-w-0">

          {/* Page Header */}
          <div className="mb-6 sm:mb-8 animate-fade-up">

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#FFF0E2] border border-[#FED7AA] flex items-center justify-center shrink-0">
                <Wallet
                  size={22}
                  className="text-[#F97316]"
                />
              </div>

              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#873B16]">
                  Deposit & Withdraw
                </h1>

                <p className="text-xs sm:text-sm text-[#A17B66] mt-1">
                  Manage your money with ease
                </p>
              </div>

            </div>

          </div>

          {/* Deposit and Withdraw Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">

            {/* Deposit Card */}
            <div className="group relative overflow-hidden bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-[#FDBA74] shadow-[0_4px_15px_rgba(135,59,22,0.08)] transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(135,59,22,0.15)] hover:border-[#F97316] animate-fade-up">

              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#873B16] via-[#F97316] to-[#FDBA74]" />

              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF3E8]/70 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

              <div className="relative z-10">

                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-[#FFF0E2] border border-[#FED7AA] flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-[#F97316] transition-all duration-300">
                  <ArrowDownToLine
                    size={25}
                    className="text-[#F97316] group-hover:text-white transition-colors duration-300"
                  />
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-[#873B16] mb-2">
                  Deposit Money
                </h2>

                <p className="text-xs sm:text-sm text-[#A17B66] mb-6 sm:mb-7">
                  Add funds to your wallet securely.
                </p>

                <label className="block text-sm font-semibold text-[#873B16] mb-2">
                  Enter Amount
                </label>

                <div className="flex items-center border border-[#F3E5D9] rounded-xl px-3 sm:px-4 bg-[#FFFBF7] focus-within:border-[#F97316] focus-within:ring-2 focus-within:ring-[#F97316]/10 transition-all">

                  <span className="text-lg font-semibold text-[#F97316]">
                    ₹
                  </span>

                  <input
                    type="text"
                    inputMode="decimal"
                    value={depositAmount}
                    onChange={(e) => {
                      setDepositAmount(e.target.value);
                      setDepositMessage("");
                    }}
                    placeholder="0.00"
                    className="w-full min-w-0 bg-transparent outline-none px-3 py-3 sm:py-4 text-sm sm:text-base text-[#873B16] font-semibold placeholder:text-[#C5A996]"
                  />

                </div>

                {depositMessage && (
                  <p
                    role="alert"
                    className={`text-xs sm:text-sm mt-3 break-words ${depositMessage.startsWith("Deposit successful")
                        ? "text-green-600"
                        : "text-red-600"
                      }`}
                  >
                    {depositMessage}
                  </p>
                )}

                <button
                  type="button"
                  disabled={loading !== ""}
                  onClick={() => handleTransaction("deposit")}
                  className="w-full mt-5 sm:mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white rounded-xl py-3 sm:py-3.5 text-sm sm:text-base font-semibold shadow-[0_5px_15px_rgba(249,115,22,0.25)] hover:shadow-[0_8px_22px_rgba(249,115,22,0.4)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <ArrowDownToLine size={19} />
                  {loading === "deposit" ? "Processing..." : "Deposit Money"}
                </button>

              </div>
            </div>

            {/* Withdraw Card */}
            <div className="group relative overflow-hidden bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-[#FDBA74] shadow-[0_4px_15px_rgba(135,59,22,0.08)] transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(135,59,22,0.15)] hover:border-[#F97316] animate-fade-up animation-delay-200">

              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#873B16] via-[#F97316] to-[#FDBA74]" />

              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF3E8]/70 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

              <div className="relative z-10">

                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-[#FFF0E2] border border-[#FED7AA] flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-[#873B16] transition-all duration-300">
                  <ArrowUpFromLine
                    size={25}
                    className="text-[#873B16] group-hover:text-white transition-colors duration-300"
                  />
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-[#873B16] mb-2">
                  Withdraw Money
                </h2>

                <p className="text-xs sm:text-sm text-[#A17B66] mb-6 sm:mb-7">
                  Transfer funds from your wallet.
                </p>

                <label className="block text-sm font-semibold text-[#873B16] mb-2">
                  Enter Amount
                </label>

                <div className="flex items-center border border-[#F3E5D9] rounded-xl px-3 sm:px-4 bg-[#FFFBF7] focus-within:border-[#F97316] focus-within:ring-2 focus-within:ring-[#F97316]/10 transition-all">

                  <span className="text-lg font-semibold text-[#F97316]">
                    ₹
                  </span>

                  <input
                    type="text"
                    inputMode="decimal"
                    value={withdrawAmount}
                    onChange={(e) => {
                      setWithdrawAmount(e.target.value);
                      setWithdrawMessage("");
                    }}
                    placeholder="0.00"
                    className="w-full min-w-0 bg-transparent outline-none px-3 py-3 sm:py-4 text-sm sm:text-base text-[#873B16] font-semibold placeholder:text-[#C5A996]"
                  />

                </div>

                {withdrawMessage && (
                  <p
                    role="alert"
                    className={`text-xs sm:text-sm mt-3 break-words ${withdrawMessage.startsWith("Withdrawal successful")
                        ? "text-green-600"
                        : "text-red-600"
                      }`}
                  >
                    {withdrawMessage}
                  </p>
                )}

                <button
                  type="button"
                  disabled={loading !== ""}
                  onClick={() => handleTransaction("withdraw")}
                  className="w-full mt-5 sm:mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-[#873B16] to-[#A34A1D] text-white rounded-xl py-3 sm:py-3.5 text-sm sm:text-base font-semibold shadow-[0_5px_15px_rgba(135,59,22,0.2)] hover:shadow-[0_8px_22px_rgba(135,59,22,0.35)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <ArrowUpFromLine size={19} />
                  {loading === "withdraw" ? "Processing..." : "Withdraw Money"}
                </button>

              </div>
            </div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
