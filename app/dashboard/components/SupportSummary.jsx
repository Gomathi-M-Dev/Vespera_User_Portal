
"use client";

import { Ticket, ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SupportSummary({
    active = 0,
    open = 0,
    inProgress = 0,
    resolved = 0,
}) {
    const router = useRouter();

    return (
        <div className="group relative overflow-hidden bg-white rounded-2xl p-4 sm:p-5 lg:p-6 border border-[#FDBA74] shadow-[0_4px_15px_rgba(135,59,22,0.08)] transition-all duration-500 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(135,59,22,0.15)] hover:border-[#F97316] animate-fade-up w-full min-w-0">

            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#873B16] via-[#F97316] to-[#FDBA74]" />

            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF3E8]/70 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

            <div className="relative z-10">

                <div className="flex justify-between items-start gap-3">

                    <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-semibold text-[#A17B66] font-body">
                            SUPPORT TICKET SUMMARY
                        </h3>

                        <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl font-bold text-[#873B16] font-heading tracking-tight transition-colors duration-300 group-hover:text-[#C2410C]">
                            {active} Active
                        </h2>
                    </div>

                    <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#FFF0E2] border border-[#FED7AA] flex items-center justify-center shrink-0 transition-all duration-500 group-hover:bg-[#F97316] group-hover:rotate-[-8deg] group-hover:scale-110">
                        <Ticket
                            size={22}
                            className="text-[#F97316] transition-colors duration-300 group-hover:text-white"
                        />
                    </div>

                </div>

                <div className="mt-5 sm:mt-6 pt-4 border-t border-[#F3E5D9] flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">

                    <p className="text-xs sm:text-sm text-[#A17B66] leading-relaxed">
                        {open} Open · {inProgress} In Progress · {resolved} Resolved
                    </p>

                    <button
                        type="button"
                        onClick={() => router.push("/support")}
                        className="inline-flex items-center gap-1 self-start sm:self-auto text-sm font-semibold text-[#C2410C] transition-all duration-300 group-hover:gap-2"
                    >
                        View tickets
                        <ArrowUpRight size={16} />
                    </button>

                </div>

            </div>

        </div>
    );
}
