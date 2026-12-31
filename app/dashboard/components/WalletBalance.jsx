
import Link from "next/link";
import { Wallet, ArrowUpRight } from "lucide-react";

export default function WalletBalance({ balance, netThisMonth }) {
    return (
        <div className="group relative overflow-hidden bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-[#FDBA74] shadow-[0_4px_15px_rgba(135,59,22,0.08)] flex justify-between items-start gap-3 transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(135,59,22,0.15)] hover:border-[#F97316] animate-fade-up w-full min-w-0">

            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#873B16] via-[#F97316] to-[#FDBA74]" />

            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF3E8]/70 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

            <div className="relative z-10 min-w-0 flex-1">

                <h3 className="text-xs sm:text-sm font-semibold text-[#A17B66] font-body">
                    Available Wallet Balance
                </h3>

                <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-[#873B16] tracking-tight transition-colors duration-300 group-hover:text-[#C2410C] break-words">
                    ₹{Number(balance || 0).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })}
                </h2>

                <p className={`mt-2 text-xs sm:text-sm break-words ${netThisMonth >= 0 ? "text-[#F97316]" : "text-red-500"}`}>
                    {netThisMonth >= 0 ? "+" : "-"}₹{Math.abs(Number(netThisMonth) || 0).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    })} net this month
                </p>

                <div className="mt-5 sm:mt-6 pt-4 border-t border-[#F3E5D9]">

                    <Link
                        href="/wallet"
                        className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#C2410C] transition-all duration-300 hover:gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded"
                    >
                        Manage Wallet
                        <ArrowUpRight size={16} />
                    </Link>

                </div>

            </div>

            <div className="relative z-10 shrink-0 w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#FFF0E2] border border-[#FED7AA] flex items-center justify-center transition-all duration-500 group-hover:bg-[#F97316] group-hover:rotate-[-8deg] group-hover:scale-110">

                <Wallet
                    size={21}
                    className="text-[#F97316] transition-colors duration-300 group-hover:text-white"
                />

            </div>

        </div>
    );
}
