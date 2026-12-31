
import { Activity } from "lucide-react";
import { useState } from "react";

export default function RecentActivity({ transactions }) {
    const activities = [...transactions].map((transaction) => ({
        ...transaction,
        title: transaction.type === "deposit"
            ? "Wallet Deposit"
            : "Wallet Withdrawal"
    })).reverse();

    const [showAll, setShowAll] = useState(false);

    const displayedActivities = showAll
        ? activities
        : activities.slice(0, 4);

    return (
        <div className="dashboard-card !h-auto !min-h-0 overflow-hidden animate-fade-up bg-white hover:bg-[#FFFBF7] rounded-2xl p-4 sm:p-5 lg:p-6 border border-[#F3E5D9] shadow-sm w-full min-w-0">

            <h2 className="font-heading text-lg sm:text-xl font-bold text-[#873B16]">
                Recent Activity
            </h2>

            <p className="mt-1 text-xs sm:text-sm text-[#A17B66] font-body">
                Latest updates on your account
            </p>

            <div className="mt-5 sm:mt-6 space-y-3 sm:space-y-5">

                {displayedActivities.map((activity, index) => (
                    <div
                        key={activity.id}
                        style={{ animationDelay: `${index * 100}ms` }}
                        className="flex items-start gap-3 p-2 -mx-2 rounded-xl animate-fade-up hover:bg-[#FFF3E8] transition-all duration-300 min-w-0"
                    >

                        <div className="dashboard-icon w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#FFF0E2] flex items-center justify-center shrink-0">
                            <Activity
                                size={18}
                                className="text-[#F97316]"
                            />
                        </div>

                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[#873B16] break-words">
                                {activity.title}
                            </p>

                            <p className="text-xs text-[#A17B66] mt-1 break-words">
                                {new Date(activity.date).toLocaleString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: true
                                })}
                            </p>
                        </div>

                    </div>
                ))}

                {displayedActivities.length === 0 && (
                    <p className="text-sm text-[#A17B66] text-center py-6">
                        No recent activity available.
                    </p>
                )}

            </div>

            <div className="mt-5 pt-4 border-t border-[#F3E5D9]">
                <button
                    type="button"
                    onClick={() => setShowAll(!showAll)}
                    className="w-full sm:w-auto text-sm font-semibold text-[#F97316] hover:text-[#EA580C] transition-colors"
                >
                    {showAll ? "Show Less" : "View All Activity"}
                </button>
            </div>

        </div>
    );
}
