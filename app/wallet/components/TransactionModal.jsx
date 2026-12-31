
"use client";

import { useEffect } from "react";
import { X, ArrowDown, ArrowUp } from "lucide-react";
import { primaryBtn, secondaryBtn, badge } from "../../components/portalStyles";
import { money } from "../data";

export default function TransactionModal({ transaction: t, onClose }) {
  const isCredit = t.type === "Credit";

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const details = [
    ["Transaction Type", isCredit ? "Credit (Incoming Deposit)" : "Debit (Outgoing Payment)"],
    ["Date & Time", t.date],
    ["Payment Method", t.method],
    ["Processing Fee", t.fee !== undefined ? money(t.fee) : "Not available"],
    ["Balance After", t.balanceAfter != null ? money(t.balanceAfter) : "Not available"],
  ];

  function download() {
    const text = [
      `Receipt ${t.id}`,
      `Amount: ${money(t.amount)}`,
      `Status: ${t.status}`,
      ...details.map(([a, b]) => `${a}: ${b}`),
    ].join("\n");

    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    link.download = `${t.id}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#3D1B0D]/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fade-in"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Transaction details"
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl sm:rounded-2xl w-full max-w-sm max-h-[90dvh] overflow-y-auto shadow-2xl border border-[#F3E5D9] animate-scale-in"
      >

        <div className="flex justify-between items-start gap-3 p-4 sm:p-5 border-b border-[#F3E5D9]">

          <div className="min-w-0">
            <h3 className="font-heading text-base sm:text-lg font-semibold text-[#873B16] flex flex-wrap items-center gap-2">
              Transaction Details

              <span className={`font-body font-normal text-xs rounded-full px-2 py-1 ${badge[t.status]}`}>
                {t.status}
              </span>
            </h3>

            <p className="text-xs text-[#A17B66] mt-1 break-all">
              Reference ID: {t.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 self-start text-[#A17B66] hover:text-[#F97316] hover:bg-[#FFF3E8] rounded-lg p-1 transition-all duration-200"
          >
            <X size={16} />
          </button>

        </div>

        <div className="p-4 sm:p-5">

          <div className={`flex items-center justify-between gap-3 rounded-xl p-3 sm:p-4 mb-3 ${isCredit ? badge.Completed : badge.Open}`}>

            <div className="min-w-0">
              <p className="text-xs uppercase">
                {t.type} amount
              </p>

              <p className="font-heading text-xl sm:text-2xl font-semibold break-all">
                {isCredit ? "+" : "-"}{money(t.amount)}
              </p>
            </div>

            {isCredit ? <ArrowDown size={20} className="shrink-0" /> : <ArrowUp size={20} className="shrink-0" />}

          </div>

          {details.map(([label, value]) => (
            <div
              key={label}
              className="flex flex-col xs:flex-row xs:justify-between gap-1 xs:gap-3 py-2.5 border-b border-[#F3E5D9] last:border-0 text-xs"
            >
              <span className="text-[#A17B66] shrink-0">
                {label}
              </span>

              <span className="text-left xs:text-right text-[#873B16] font-medium break-words min-w-0">
                {value}
              </span>
            </div>
          ))}

        </div>

        <div className="bg-[#FFF7F0] p-4 border-t border-[#F3E5D9]">

          <a
            href="/support"
            className="block text-xs text-[#C2410C] mb-3 hover:text-[#873B16] hover:underline transition-colors duration-200"
          >
            Report an issue with this transaction
          </a>

          <div className="flex flex-col-reverse sm:flex-row gap-2">

            <button
              type="button"
              onClick={onClose}
              className={`${secondaryBtn} w-full sm:w-auto`}
            >
              Close
            </button>

            <button
              type="button"
              onClick={download}
              className={`${primaryBtn} w-full sm:w-auto`}
            >
              Download Receipt
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}
