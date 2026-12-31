
"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { card, input, primaryBtn, secondaryBtn, mono } from "../../components/portalStyles";
import { sources, money } from "../data";

export default function FundWallet({ balance, onAdd, onBack }) {
  const [amount, setAmount] = useState("500.00");
  const [index, setIndex] = useState(0);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!(Number(amount) > 0)) return setError("Enter an amount greater than 0.");
    onAdd(Number(amount), sources[index]);
  }

  return (
    <div className="w-full max-w-xl mx-auto min-w-0 animate-fade-up">

      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-[#9A5B3B] hover:text-[#F97316] mb-4 transition-colors duration-200"
      >
        <ArrowLeft size={15} />
        Back to Wallet
      </button>

      <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#873B16]">
        Fund Your Vespera Wallet
      </h2>

      <p className="text-xs sm:text-sm text-[#A17B66] mt-1 mb-5">
        Current available balance:{" "}
        <b className={`${mono} text-[#873B16]`}>
          {money(balance)}
        </b>
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={`${card} dashboard-card p-4 sm:p-5 lg:p-6 min-w-0`}
      >

        <label htmlFor="amount" className="text-sm font-medium text-[#873B16]">
          Amount to add (USD)
        </label>

        <div className="relative mt-2">
          <span className={`absolute left-3 top-1/2 -translate-y-1/2 text-[#873B16] ${mono}`}>
            $
          </span>

          <input
            id="amount"
            type="number"
            min="1"
            step="0.01"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError("");
            }}
            className={`${input} ${mono} !pl-8 !text-lg font-bold w-full`}
          />
        </div>

        {error && (
          <p role="alert" className="text-xs text-red-600 mt-2">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-[#A17B66]">
          <span>Quick select:</span>

          {[100, 250, 500, 1000].map((value) => (
            <button
              type="button"
              key={value}
              onClick={() => {
                setAmount(value.toFixed(2));
                setError("");
              }}
              className={`rounded-full px-3 py-1 ${mono} transition-all duration-200 ${Number(amount) === value
                  ? "bg-[#F97316] text-white shadow-sm"
                  : "bg-[#FFF3E8] text-[#873B16] hover:bg-[#FED7AA]"
                }`}
            >
              +${value.toLocaleString("en-US")}
            </button>
          ))}
        </div>

        <p className="text-sm font-medium text-[#873B16] mt-5 sm:mt-6 mb-2">
          Funding source
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

          {sources.map((source, i) => (
            <label
              key={source.name}
              className={`flex items-start sm:items-center gap-3 border rounded-lg p-3 cursor-pointer transition-all duration-200 min-w-0 ${index === i
                  ? "border-[#F97316] bg-[#FFF3E8] shadow-sm"
                  : "border-[#F3E5D9] hover:border-[#FDBA74] hover:bg-[#FFFBF7]"
                }`}
            >
              <input
                type="radio"
                name="source"
                checked={index === i}
                onChange={() => setIndex(i)}
                className="accent-[#F97316] shrink-0 mt-1 sm:mt-0"
              />

              <span className="text-xs font-semibold text-[#873B16] min-w-0 break-words">
                {source.name}
                <span className="block font-normal text-[#A17B66] mt-0.5">
                  {source.note}
                </span>
              </span>
            </label>
          ))}

        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 sm:gap-3 border-t border-[#F3E5D9] mt-5 pt-4">

          <button
            type="button"
            onClick={onBack}
            className={`${secondaryBtn} w-full sm:w-auto`}
          >
            Cancel
          </button>

          <button
            type="submit"
            className={`${primaryBtn} w-full sm:w-auto`}
          >
            Add Money Now
          </button>

        </div>

      </form>
    </div>
  );
}
