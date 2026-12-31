
import { useState } from "react";

export default function RecentTransactions({ transactions }) {
    const [showAll, setShowAll] = useState(false);

    const displayedTransactions = showAll
        ? transactions
        : transactions.slice(0, 4);

    return (
        <div className="dashboard-card animate-fade-up bg-white hover:bg-[#FFFBF7] rounded-2xl p-4 sm:p-5 lg:p-6 border border-[#F3E5D9] shadow-sm w-full min-w-0">

            <h2 className="font-heading text-lg sm:text-xl font-bold text-[#873B16]">
                Recent Transactions
            </h2>

            <p className="mt-1 text-xs sm:text-sm text-[#A17B66] font-body">
                Your latest wallet transactions
            </p>

            <div className="mt-5 sm:mt-6 overflow-x-auto w-full">
                <table className="w-full min-w-[520px] text-left">

                    <thead>
                        <tr className="text-xs sm:text-sm text-[#9A6B50] border-b border-[#F3E5D9]">
                            <th className="py-3 px-2 sm:px-3 font-semibold">Transaction</th>
                            <th className="py-3 px-2 sm:px-3 font-semibold">Date</th>
                            <th className="py-3 px-2 sm:px-3 font-semibold">Amount</th>
                            <th className="py-3 px-2 sm:px-3 font-semibold">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions.length === 0 ? (
                            <tr>
                                <td
                                    colSpan="4"
                                    className="py-6 text-center text-[#A17B66] text-sm"
                                >
                                    No transactions yet
                                </td>
                            </tr>
                        ) : (
                            displayedTransactions.map((transaction, index) => (
                                <tr
                                    key={transaction.id}
                                    style={{ animationDelay: `${index * 100}ms` }}
                                    className="border-b border-[#F3E5D9] hover:bg-[#FFF3E8] transition-all duration-300 animate-fade-up"
                                >
                                    <td className="py-3 sm:py-4 px-2 sm:px-3 text-xs sm:text-sm font-medium text-[#873B16] whitespace-nowrap">
                                        {transaction.type === "deposit"
                                            ? "Wallet Deposit"
                                            : "Wallet Withdrawal"}
                                    </td>

                                    <td className="py-3 sm:py-4 px-2 sm:px-3 text-xs sm:text-sm text-[#A17B66] whitespace-nowrap">
                                        {transaction.date}
                                    </td>

                                    <td className={`py-3 sm:py-4 px-2 sm:px-3 text-xs sm:text-sm font-semibold whitespace-nowrap ${
                                        transaction.type === "deposit"
                                            ? "text-[#F97316]"
                                            : "text-[#9A3412]"
                                    }`}>
                                        {transaction.type === "deposit" ? "+" : "-"}₹
                                        {Math.abs(Number(transaction.amount) || 0).toLocaleString("en-IN", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })}
                                    </td>

                                    <td className="py-3 sm:py-4 px-2 sm:px-3 text-xs sm:text-sm whitespace-nowrap">
                                        <span className="px-2 sm:px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF0E2] text-[#C2410C]">
                                            {transaction.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>

                </table>
            </div>

            {transactions.length > 4 && (
                <div className="mt-5 pt-4 border-t border-[#F3E5D9]">
                    <button
                        type="button"
                        onClick={() => setShowAll(!showAll)}
                        className="w-full sm:w-auto text-sm font-semibold text-[#F97316] hover:text-[#EA580C] transition-colors"
                    >
                        {showAll ? "Show Less" : "View All Transactions"}
                    </button>
                </div>
            )}

        </div>
    );
}
