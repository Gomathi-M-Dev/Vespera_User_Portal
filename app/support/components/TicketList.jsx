
"use client";

import { useState } from "react";
import { CirclePlus, Search, Ticket, Inbox } from "lucide-react";
import {
  input,
  primaryBtn,
  mono,
  badge,
} from "../../components/portalStyles";

const summary = [
  ["Open", "Awaiting Review", "Open"],
  ["In Progress", "Specialist Assigned", "In Progress"],
  ["Resolved", "Closed", "Resolved"],
];

export default function TicketList({ tickets, onOpen, onCreate }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const rows = tickets.filter(
    (t) =>
      `${t.id} ${t.subject}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (status === "All" || t.status === status)
  );

  return (
    <div className="w-full min-w-0">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">

        <div className="min-w-0">
          <h2 className="text-xl sm:text-2xl font-bold text-[#873B16]">
            Support Tickets
          </h2>

          <p className="text-xs sm:text-sm text-[#A17B66] mt-1 leading-relaxed">
            Track your inquiries and review support replies.
          </p>
        </div>

        <button
          type="button"
          onClick={onCreate}
          className={`${primaryBtn} w-full sm:w-auto shrink-0 justify-center`}
        >
          <CirclePlus size={17} />
          Create Support Ticket
        </button>

      </div>

      {/* Ticket Summary */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 mt-5 sm:mt-6">

        {summary.map(([name, label, key]) => (
          <div
            key={key}
            className="bg-white rounded-xl border border-[#F3E5D9] p-3 sm:p-4 flex items-center justify-between gap-3 min-w-0"
          >
            <div className="min-w-0">
              <p className="text-xs text-[#A17B66]">
                {name}
              </p>

              <span className="block mt-1 text-xl sm:text-2xl font-bold text-[#873B16]">
                {tickets.filter((t) => t.status === key).length}
              </span>
            </div>

            <span className={`text-[10px] sm:text-xs text-center font-medium rounded-full px-2 sm:px-3 py-1.5 shrink-0 ${badge[key]}`}>
              {label}
            </span>
          </div>
        ))}

      </div>

      {/* Ticket History */}

      <div className="bg-white border border-[#F3E5D9] rounded-xl mt-5 sm:mt-6 overflow-hidden min-w-0">

        <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-[#F3E5D9]">

          <Ticket size={20} className="text-[#F97316] shrink-0" />

          <h3 className="text-base sm:text-lg font-semibold text-[#873B16]">
            Ticket History
          </h3>

        </div>

        {/* Search and Filter */}

        <div className="flex flex-col sm:flex-row justify-between gap-3 p-3 sm:p-5">

          <div className="relative w-full sm:flex-1 sm:max-w-md min-w-0">

            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A17B66]"
            />

            <input
              aria-label="Search tickets"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ticket ID or subject..."
              className={`${input} !pl-9 !py-2.5 w-full min-w-0`}
            />

          </div>

          <select
            aria-label="Filter by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${input} !w-full sm:!w-auto !py-2.5 cursor-pointer`}
          >
            <option value="All">All Statuses</option>
            <option>Open</option>
            <option>In Progress</option>
            <option>Resolved</option>
          </select>

        </div>

        {/* Responsive Table */}

        <div className="w-full overflow-x-auto">

          <table className="w-full min-w-[700px] text-left text-sm">

            <thead className="bg-[#FFFBF7] text-xs uppercase text-[#9A5B3B]">
              <tr>
                {[
                  "Ticket ID",
                  "Subject",
                  "Category",
                  "Priority",
                  "Created Date",
                  "Status",
                  "Action",
                ].map((h) => (
                  <th
                    key={h}
                    className="px-3 sm:px-4 py-3 font-semibold whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>

              {rows.map((t) => (
                <tr
                  key={t.id}
                  className="border-t border-[#F3E5D9] hover:bg-[#FFFBF7] transition-colors"
                >

                  <td className={`px-3 sm:px-4 py-4 whitespace-nowrap text-[#873B16] ${mono}`}>
                    {t.id}
                  </td>

                  <td className="px-3 sm:px-4 py-4 font-medium text-[#873B16] max-w-[220px] break-words">
                    {t.subject}
                  </td>

                  <td className="px-3 sm:px-4 py-4 text-[#A17B66]">
                    {t.category}
                  </td>

                  <td className="px-3 sm:px-4 py-4 text-[#873B16]">
                    {t.priority}
                  </td>

                  <td className={`px-3 sm:px-4 py-4 text-xs whitespace-nowrap text-[#A17B66] ${mono}`}>
                    {t.date}
                  </td>

                  <td className="px-3 sm:px-4 py-4">
                    <span className={`text-xs font-semibold whitespace-nowrap rounded-full px-3 py-1.5 ${badge[t.status]}`}>
                      {t.status}
                    </span>
                  </td>

                  <td className="px-3 sm:px-4 py-4">
                    <button
                      type="button"
                      onClick={() => onOpen(t.id)}
                      className="text-xs font-semibold text-[#C2410C] hover:underline whitespace-nowrap"
                    >
                      {t.status === "Resolved" ? "View archive" : "Open thread"}
                    </button>
                  </td>

                </tr>
              ))}

              {rows.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-8 sm:p-10 text-center">

                    <Inbox
                      size={30}
                      className="mx-auto text-[#C9A991] mb-3"
                    />

                    <p className="text-sm font-semibold text-[#873B16]">
                      No tickets found
                    </p>

                    <p className="text-xs text-[#A17B66] mt-1">
                      Your support ticket history will appear here.
                    </p>

                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
