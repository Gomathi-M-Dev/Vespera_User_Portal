
"use client";

import { useEffect, useState } from "react";
import {
  Headset,
  Plus,
  Ticket,
  Search,
  ChevronRight,
  Inbox,
  Trash2
} from "lucide-react";

import TicketForm from "./components/TicketForm";
import TicketDetails from "./components/TicketDetails";
import DashboardLayout from "../components/DashboardLayout";

export default function SupportPage() {
  const [tickets, setTickets] = useState([]);
  const [view, setView] = useState("list");
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [ticketDetails, setTicketDetails] = useState(null);

  const selected = ticketDetails;

  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.subject.toLowerCase().includes(search.toLowerCase()) ||
      String(ticket.id).toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      ticket.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  async function openTicket(id) {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/support/tickets/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch ticket details");
      }

      setTicketDetails({
        ...data.ticket,
        date: new Date(data.ticket.createdAt).toLocaleDateString(),
        agent: "Not assigned",
        reference: "—",
        messages: data.messages.map((m) => ({
          id: m.id,
          mine: m.senderType === "customer",
          from: m.senderType === "support"
            ? "Vespera Support"
            : "Customer",
          time: new Date(m.createdAt).toLocaleString(),
          text: m.message,
        })),
      });

      setSelectedId(id);
      setView("list");

    } catch (error) {
      console.error("Fetch ticket details error:", error);
    }
  }

  async function createTicket({ description, file, ...fields }) {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/support/tickets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject: fields.subject,
          description,
          category: fields.category,
          priority: fields.priority,
          attachment: file || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create ticket");
      }

      setTickets((prev) => [data.ticket, ...prev]);

      await openTicket(data.ticket.id);

      setTimeout(async () => {
        try {
          const token = sessionStorage.getItem("token");

          const replyResponse = await fetch(
            `http://localhost:5000/api/support/tickets/${data.ticket.id}/support-reply`,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const replyData = await replyResponse.json();

          if (!replyResponse.ok) {
            throw new Error(replyData.message || "Failed to save support reply");
          }

          await openTicket(data.ticket.id);

          setTickets((prev) =>
            prev.map((ticket) =>
              ticket.id === data.ticket.id
                ? { ...ticket, status: "In Progress" }
                : ticket
            )
          );

        } catch (error) {
          console.error("Support reply error:", error);
        }
      }, 2000);

    } catch (error) {
      console.error("Create ticket error:", error);
    }
  }

  async function addReply(text) {
    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/support/tickets/${selectedId}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ message: text }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add reply");
      }

      await openTicket(selectedId);

      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === selectedId
            ? { ...ticket, status: "In Progress" }
            : ticket
        )
      );

    } catch (error) {
      console.error("Add reply error:", error);
    }
  }

  async function handleDeleteMessage(messageId) {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/support/tickets/${selectedId}/messages/${messageId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setTicketDetails((prev) => ({
        ...prev,
        messages: prev.messages.filter((m) => m.id !== messageId),
      }));

    } catch (error) {
      console.error("Delete message error:", error);
    }
  }

  async function handleDeleteTicket(ticketId) {
    if (!window.confirm("Delete this ticket and its entire conversation?")) return;

    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/support/tickets/${ticketId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.text();

      console.log("Delete status:", response.status);
      console.log("Delete response:", result);

      if (!response.ok) {
        throw new Error(result);
      }

      setTickets((prev) => prev.filter((t) => t.id !== ticketId));

      if (selectedId === ticketId) {
        setSelectedId(null);
        setTicketDetails(null);
      }

    } catch (error) {
      console.error("Delete ticket error:", error);
    }
  }

  const statusStyle = {
    Open: "bg-[#FFF0E2] text-[#C2410C]",
    "In Progress": "bg-[#FFF1C2] text-[#946200]",
    Resolved: "bg-[#E8F0E3] text-[#3D4B37]",
  };

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/support/tickets", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch tickets");
        }

        setTickets(data.tickets || []);

      } catch (error) {
        console.error("Fetch tickets error:", error);
      }
    };

    fetchTickets();
  }, []);

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-7xl min-w-0 font-body text-[#873B16]">

        {view === "create" ? (
          <TicketForm
            onSubmit={createTicket}
            onBack={() => setView("list")}
          />
        ) : (
          <div className="bg-white border border-[#F3E5D9] rounded-xl overflow-hidden min-w-0">

            {/* Header */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 border-b border-[#F3E5D9]">

              <div className="flex items-center gap-3 min-w-0">

                <Headset size={23} className="text-[#F97316] shrink-0" />

                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-[#873B16]">
                    Support Tickets
                  </h2>

                  <p className="text-xs text-[#A17B66] mt-1">
                    Track and manage your support requests
                  </p>
                </div>

              </div>

              <button
                type="button"
                onClick={() => setView("create")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F97316] text-white rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-[#EA580C] transition-colors shrink-0"
              >
                <Plus size={17} />
                New Ticket
              </button>

            </div>

            {/* Two Column Layout */}

            <div className="grid grid-cols-1 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)] min-h-[500px] lg:min-h-[600px]">

              {/* Ticket Sidebar */}

              <aside className="border-b md:border-b-0 md:border-r border-[#F3E5D9] bg-[#FFFBF7] min-w-0">

                <div className="p-3 sm:p-4 border-b border-[#F3E5D9]">

                  <div className="flex items-center justify-between mb-4">

                    <h3 className="text-base font-semibold text-[#873B16]">
                      My Tickets
                    </h3>

                    <span className="text-xs font-medium bg-[#FFF0E2] text-[#C2410C] px-2.5 py-1 rounded-full">
                      {tickets.length}
                    </span>

                  </div>

                  <div className="relative">

                    <Search
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A17B66]"
                    />

                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search tickets..."
                      className="w-full min-w-0 pl-9 pr-3 py-2.5 text-xs bg-white border border-[#F3E5D9] rounded-lg outline-none focus:border-[#F97316] transition-colors"
                    />

                  </div>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full mt-3 px-3 py-2.5 text-xs bg-white border border-[#F3E5D9] rounded-lg outline-none focus:border-[#F97316]"
                  >
                    <option value="All">All Status</option>
                    <option value="open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>

                </div>

                <div className="p-3 space-y-2 max-h-[420px] md:max-h-[650px] overflow-y-auto">

                  {filteredTickets.length === 0 ? (
                    <div className="py-8 sm:py-10 text-center">

                      <Inbox
                        size={28}
                        className="mx-auto text-[#C9A991] mb-3"
                      />

                      <p className="text-sm font-medium text-[#873B16]">
                        No tickets found
                      </p>

                      <p className="text-xs text-[#A17B66] mt-1">
                        Your tickets will appear here.
                      </p>

                    </div>
                  ) : (
                    filteredTickets.map((ticket) => {
                      const isActive = selectedId === ticket.id;

                      return (
                        <div
                          key={ticket.id}
                          onClick={() => openTicket(ticket.id)}
                          className={`w-full min-w-0 text-left p-3 rounded-lg border cursor-pointer transition-colors ${isActive
                              ? "bg-[#FFF3E8] border-[#F97316]"
                              : "bg-white border-[#F3E5D9] hover:bg-[#FFF7F0] hover:border-[#FDBA74]"
                            }`}
                        >

                          <div className="flex items-start gap-3">

                            <Ticket
                              size={18}
                              className={`shrink-0 mt-1 ${isActive
                                  ? "text-[#F97316]"
                                  : "text-[#A17B66]"
                                }`}
                            />

                            <div className="flex-1 min-w-0">

                              <div className="flex items-center justify-between gap-2">

                                <p className="text-sm font-semibold text-[#873B16] truncate">
                                  Ticket {tickets.indexOf(ticket) + 1}
                                </p>

                                <ChevronRight
                                  size={15}
                                  className="shrink-0 text-[#A17B66]"
                                />

                              </div>

                              <p className="text-xs text-[#873B16] mt-1 truncate">
                                {ticket.subject}
                              </p>

                              <div className="flex flex-wrap items-center justify-between gap-2 mt-2">

                                <span className="text-[10px] text-[#A17B66]">
                                  {ticket.date
                                    ? ticket.date
                                    : new Date(ticket.createdAt).toLocaleDateString()}
                                </span>

                                <span
                                  className={`text-[10px] font-semibold px-2 py-1 rounded-full ${statusStyle[ticket.status] ||
                                    "bg-[#FFF0E2] text-[#C2410C]"
                                    }`}
                                >
                                  {ticket.status}
                                </span>

                              </div>

                              <div className="flex justify-end mt-2">

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteTicket(ticket.id);
                                  }}
                                  className="text-red-500 hover:text-red-700 p-1"
                                  title="Delete ticket"
                                >
                                  <Trash2 size={15} />
                                </button>

                              </div>

                            </div>

                          </div>

                        </div>
                      );
                    })
                  )}

                </div>

              </aside>

              {/* Conversation Area */}

              <main className="min-w-0 bg-white p-3 sm:p-4 lg:p-6">

                {selected ? (
                  <TicketDetails
                    ticket={selected}
                    onReply={addReply}
                    onBack={() => setTicketDetails(null)}
                    onDeleteMessage={handleDeleteMessage}
                    onDeleteTicket={handleDeleteTicket}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 sm:py-16 text-center">

                    <Inbox
                      size={40}
                      className="text-[#C9A991] mb-3"
                    />

                    <p className="text-sm font-semibold text-[#873B16]">
                      Select a ticket
                    </p>

                    <p className="text-xs text-[#A17B66] mt-1">
                      Choose a ticket to view its details.
                    </p>

                  </div>
                )}

              </main>

            </div>

          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
