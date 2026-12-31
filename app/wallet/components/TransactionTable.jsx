
"use client";

import { useState } from "react";
import { Search, ArrowDown, ArrowUp } from "lucide-react";
import { card, input, mono, badge } from "../../components/portalStyles";
import { money } from "../data";

export default function TransactionTable({ transactions, onSelect }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");

  const rows = transactions.filter(
    (t) =>
      `${t.id} ${t.note}`.toLowerCase().includes(search.toLowerCase()) &&
      (type === "All" || t.type === type) &&
      (status === "All" || t.status === status)
  );

  return (
    <div className={`${card} dashboard-card mt-4 sm:mt-6 overflow-hidden animate-fade-up min-w-0`}>

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 p-4 sm:p-5">

        <div className="min-w-0">
          <h2 className="font-heading text-lg sm:text-xl font-semibold text-[#873B16]">
            Transaction History
          </h2>

          <p className="text-xs text-[#A17B66] mt-1">
            Click any transaction row to inspect full receipt details.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 w-full xl:w-auto">

          <div className="relative min-w-0">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A17B66]"
            />

            <input
              aria-label="Search transactions"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID or note..."
              className={`${input} !pl-8 !py-2 w-full`}
            />
          </div>

          <select
            aria-label="Filter by type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className={`${input} !w-full !py-2`}
          >
            <option value="All">All Types</option>
            <option>Credit</option>
            <option>Debit</option>
          </select>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${input} !w-full !py-2`}
          >
            <option value="All">All Statuses</option>
            <option>Completed</option>
            <option>Pending</option>
            <option>Failed</option>
          </select>

        </div>

      </div>

      <div className="overflow-x-auto w-full">

        <table className="w-full min-w-[660px] text-left text-sm whitespace-nowrap">

          <thead className="bg-[#FFF3E8] text-xs uppercase text-[#9A5B3B]">
            <tr>
              {["Transaction ID", "Type", "Amount", "Date & Time", "Status", "Details"].map((h) => (
                <th key={h} className="px-3 sm:px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {rows.map((t) => (
              <tr
                key={t.id}
                onClick={() => onSelect(t)}
                className="border-t border-[#F3E5D9] cursor-pointer hover:bg-[#FFF7F0] transition-colors duration-200"
              >

                <td className={`px-3 sm:px-4 py-3 text-[#873B16] ${mono}`}>
                  {t.id}
                </td>

                <td className="px-3 sm:px-4 py-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ${t.type === "Credit" ? badge.Completed : badge.Open}`}>
                    {t.type === "Credit" ? <ArrowDown size={12} /> : <ArrowUp size={12} />}
                    {t.type}
                  </span>
                </td>

                <td className={`px-3 sm:px-4 py-3 text-[#873B16] font-medium ${mono}`}>
                  {t.type === "Credit" ? "+" : "-"}{money(t.amount)}
                </td>

                <td className={`px-3 sm:px-4 py-3 text-xs text-[#A17B66] ${mono}`}>
                  {t.date}
                </td>

                <td className="px-3 sm:px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs ${badge[t.status]}`}>
                    {t.status}
                  </span>
                </td>

                <td className="px-3 sm:px-4 py-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(t);
                    }}
                    className="text-xs font-semibold text-[#C2410C] hover:text-[#873B16] hover:underline transition-colors duration-200"
                  >
                    View
                  </button>
                </td>

              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-sm text-[#A17B66]">
                  No transactions match your filters.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>
    </div>
  );
}
