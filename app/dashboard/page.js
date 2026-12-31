
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import WalletBalance from "./components/WalletBalance";
import TransactionHistory from "./components/TransactionHistory";
import SupportSummary from "./components/SupportSummary";
import DailyWalletActivity from "./components/DailyWalletActivity";
import RecentTransactions from "./components/RecentTransactions";
import RecentActivity from "./components/RecentActivity";
import DashboardLayout from "../components/DashboardLayout";

export default function DashboardPage() {
    const router = useRouter();

    const [walletBalance, setWalletBalance] = useState(0);
    const [transactions, setTransactions] = useState([]);
    const [netThisMonth, setNetThisMonth] = useState(0);
    const [totalVolume, setTotalVolume] = useState(0);
    const [supportTickets, setSupportTickets] = useState([]);

    async function fetchWalletData() {
        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch("http://localhost:5000/api/wallet", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch wallet");
            }

            setWalletBalance(Number(data.balance));

            setTransactions(
                data.transactions.map((transaction) => ({
                    id: transaction.id,
                    type: transaction.type,
                    amount: Number(transaction.amount),
                    date: transaction.createdAt,
                    status: transaction.status === "success"
                        ? "Completed"
                        : transaction.status,
                }))
            );

            const currentDate = new Date();

            const monthlyTransactions = data.transactions.filter((transaction) => {
                const transactionDate = new Date(transaction.createdAt);

                return (
                    transactionDate.getMonth() === currentDate.getMonth() &&
                    transactionDate.getFullYear() === currentDate.getFullYear() &&
                    transaction.status === "success"
                );
            });

            const monthlyNet = monthlyTransactions.reduce((total, transaction) => {
                return transaction.type === "deposit"
                    ? total + Number(transaction.amount)
                    : total - Number(transaction.amount);
            }, 0);

            setNetThisMonth(monthlyNet);

            const volume = data.transactions
                .filter((transaction) => transaction.status === "success")
                .reduce((total, transaction) => {
                    return total + Number(transaction.amount);
                }, 0);

            setTotalVolume(volume);

        } catch (error) {
            console.error("Dashboard wallet error:", error);
        }
    }

    async function fetchSupportTickets() {
        try {
            const token = sessionStorage.getItem("token");

            const response = await fetch(
                "http://localhost:5000/api/support/tickets",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch support tickets");
            }

            setSupportTickets(data.tickets || []);

        } catch (error) {
            console.error("Dashboard support error:", error);
        }
    }

    useEffect(() => {
        const token = sessionStorage.getItem("token");
        const isLoggedIn = sessionStorage.getItem("isLoggedIn");

        if (!token || isLoggedIn !== "true") {
            sessionStorage.removeItem("token");
            sessionStorage.removeItem("isLoggedIn");
            router.replace("/");
            return;
        }

        fetchWalletData();
        fetchSupportTickets();

    }, [router]);

    const currentHour = new Date().getHours();

    const greeting =
        currentHour < 12
            ? "Good Morning!"
            : currentHour < 17
                ? "Good Afternoon!"
                : "Good Evening!";

    const today = new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <DashboardLayout>
            <div className="animate-dashboard w-full min-w-0">

                {/* Welcome Section */}
                <div className="relative overflow-hidden rounded-2xl border border-[#FED7AA] bg-gradient-to-r from-[#FFF1E6] via-[#FFF7ED] to-[#FFE2C7] p-5 sm:p-6 lg:p-7 shadow-sm animate-fade-up">

                    <div className="absolute -right-10 -top-16 w-40 h-40 sm:w-56 sm:h-56 rounded-full bg-[#FDBA74]/20 blur-2xl pointer-events-none"></div>

                    <div className="relative z-10 min-w-0">
                        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#873B16]">
                            {greeting}
                        </h1>

                        <p className="mt-2 text-xs sm:text-sm text-[#9A5B3B] font-body leading-relaxed max-w-2xl">
                            Here is your financial overview, wallet ledger, and support status for {today}.
                        </p>
                    </div>

                    <div className="absolute right-4 sm:right-8 bottom-3 sm:bottom-5 text-5xl sm:text-7xl font-bold text-[#F97316]/10 select-none pointer-events-none">
                        V
                    </div>

                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 mt-5 sm:mt-6 lg:mt-8 gap-4 sm:gap-5 lg:gap-6 animate-fade-up animation-delay-100">

                    <WalletBalance
                        balance={walletBalance}
                        netThisMonth={netThisMonth}
                    />

                    <TransactionHistory
                        transactions={transactions}
                        totalVolume={totalVolume}
                    />

                    <SupportSummary
                        active={supportTickets.filter(
                            (t) => ["open", "in progress"].includes(t.status.toLowerCase())
                        ).length}
                        open={supportTickets.filter(
                            (t) => t.status.toLowerCase() === "open"
                        ).length}
                        inProgress={supportTickets.filter(
                            (t) => t.status.toLowerCase() === "in progress"
                        ).length}
                        resolved={supportTickets.filter(
                            (t) => t.status.toLowerCase() === "resolved"
                        ).length}
                    />

                </div>

                {/* Daily Wallet Activity */}
                <div className="mt-5 sm:mt-6 lg:mt-8 w-full min-w-0 animate-fade-up animation-delay-200">
                    <DailyWalletActivity transactions={transactions} />
                </div>

                {/* Recent Transactions and Activity */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 mt-5 sm:mt-6 lg:mt-8 w-full min-w-0 animate-fade-up animation-delay-300">

                    <RecentTransactions transactions={transactions} />

                    <RecentActivity transactions={transactions} />

                </div>

            </div>
        </DashboardLayout>
    );
}
