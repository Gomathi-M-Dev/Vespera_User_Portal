
"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Send,
  Clock3,
  UserRound,
  CalendarDays,
  Tag,
  MessageCircle,
  Headset,
  Trash2,
} from "lucide-react";

import {
  input,
  primaryBtn,
  badge,
} from "../../components/portalStyles";

export default function TicketDetails({
  ticket,
  onReply,
  onBack,
  onDeleteMessage
}) {
  const [reply, setReply] = useState("");
  const [profileName, setProfileName] = useState("Customer");

  useEffect(() => {
    try {
      const savedProfile = JSON.parse(
        localStorage.getItem("vesperaProfile") || "{}"
      );

      setProfileName(savedProfile.name || "Customer");
    } catch {
      setProfileName("Customer");
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (!reply.trim()) return;

    onReply(reply.trim());
    setReply("");
  }

  const info = [
    { label: "Category", value: ticket.category, icon: Tag },
    { label: "Created Date", value: ticket.date, icon: CalendarDays },
    { label: "Assigned Agent", value: ticket.agent, icon: UserRound },
  ];

  const messages = ticket.messages || [];

  return (
    <div className="w-full min-w-0">

      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#9A5B3B] hover:text-[#F97316] mb-4 sm:mb-5 transition-colors"
      >
        <ArrowLeft size={17} />
        Back to Tickets
      </button>

      {/* Ticket Header */}

      <div className="bg-white border border-[#F3E5D9] rounded-xl p-4 sm:p-5 lg:p-6 min-w-0">

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">

              <span className="text-xs font-medium text-[#A17B66]">
                {ticket.id}
              </span>

              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[ticket.status] || "bg-[#FFF0E2] text-[#C2410C]"}`}>
                {ticket.status}
              </span>

            </div>

            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#873B16] break-words">
              {ticket.subject}
            </h2>
          </div>

          <span className={`self-start shrink-0 rounded-lg px-3 py-2 text-xs font-semibold ${badge[ticket.status] || "bg-[#FFF0E2] text-[#C2410C]"}`}>
            {ticket.priority} Priority
          </span>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5 pt-5 border-t border-[#F3E5D9]">

          {info.map(({ label, value, icon: Icon }) => (
            <div key={label} className="min-w-0 flex items-start gap-2">

              <Icon size={17} className="text-[#C47B50] shrink-0 mt-1" />

              <div className="min-w-0">
                <p className="text-xs text-[#A17B66]">
                  {label}
                </p>

                <p className="text-sm font-medium text-[#873B16] mt-1 break-words">
                  {value || "—"}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Conversation */}

      <div className="bg-white border border-[#F3E5D9] rounded-xl mt-4 sm:mt-5 min-w-0 overflow-hidden">

        <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-[#F3E5D9]">

          <div className="flex items-center gap-3 min-w-0">

            <MessageCircle size={20} className="text-[#F97316] shrink-0" />

            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-[#873B16]">
                Conversation
              </h3>

              <p className="text-xs text-[#A17B66] mt-0.5">
                Ticket messages and replies
              </p>
            </div>

          </div>

          <span className="text-xs text-[#A17B66] shrink-0">
            {messages.length} Messages
          </span>

        </div>

        <div className="px-3 sm:px-5 lg:px-6 py-4 sm:py-5 space-y-4 sm:space-y-5">

          {messages.length === 0 ? (
            <div className="text-center py-8 sm:py-10">

              <MessageCircle
                size={28}
                className="mx-auto text-[#C9A991] mb-3"
              />

              <p className="text-sm font-medium text-[#873B16]">
                No messages yet
              </p>

              <p className="text-xs text-[#A17B66] mt-1">
                Your conversation will appear here.
              </p>

            </div>
          ) : (
            messages.map((m, i) => (
              <div
                key={m.id || i}
                className={`flex min-w-0 ${m.mine ? "justify-end" : "justify-start"}`}
              >

                <div
                  className={`w-full sm:max-w-[85%] min-w-0 rounded-xl px-3 sm:px-4 py-3 ${m.mine
                    ? "bg-[#FFF3E8] rounded-tr-sm"
                    : "bg-[#F8F7F5] rounded-tl-sm"
                    }`}
                >

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">

                    <div className="flex items-center gap-2 min-w-0">

                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.mine
                        ? "bg-[#F97316] text-white"
                        : "bg-[#EDE5DE] text-[#873B16]"
                        }`}>
                        {m.mine ? (
                          <UserRound size={15} />
                        ) : (
                          <Headset size={15} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#873B16] break-words">
                          {m.mine
                            ? `${profileName} (You)`
                            : `${m.from} · Vespera Support`}
                        </p>

                        <p className="text-[11px] text-[#A17B66]">
                          {m.mine ? "Customer" : "Support Team"}
                        </p>
                      </div>

                    </div>

                    <div className="flex items-center gap-3 pl-10 sm:pl-0">

                      <span className="flex items-center gap-1 text-[11px] text-[#A17B66]">
                        <Clock3 size={12} />
                        {m.time}
                      </span>

                      {m.mine && (
                        <button
                          type="button"
                          onClick={() => onDeleteMessage(m.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          title="Delete my message"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}

                    </div>

                  </div>

                  <p className="text-sm text-[#49372D] mt-3 whitespace-pre-line break-words leading-6">
                    {m.text}
                  </p>

                </div>

              </div>
            ))
          )}

        </div>

        {/* Reply Section */}

        {ticket.status !== "Resolved" ? (
          <form
            onSubmit={handleSubmit}
            className="border-t border-[#F3E5D9] px-3 sm:px-5 lg:px-6 py-4 sm:py-5"
          >

            <label className="block text-sm font-semibold text-[#873B16] mb-2">
              Write a Reply
            </label>

            <textarea
              rows={4}
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Type your message here..."
              className={`${input} w-full min-w-0 resize-y min-h-[110px]`}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-3">

              <p className="text-xs text-[#A17B66] leading-relaxed">
                Reply to continue your support conversation.
              </p>

              <button
                type="submit"
                disabled={!reply.trim()}
                className={`${primaryBtn} w-full sm:w-auto justify-center disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <Send size={15} />
                Send Reply
              </button>

            </div>

          </form>
        ) : (
          <div className="border-t border-[#F3E5D9] px-3 sm:px-5 lg:px-6 py-4 sm:py-5">
            <p className="text-sm text-[#3D4B37] bg-[#E8F0E3] rounded-lg p-3 sm:p-4 leading-relaxed">
              This ticket has been resolved. Replies are closed.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}
