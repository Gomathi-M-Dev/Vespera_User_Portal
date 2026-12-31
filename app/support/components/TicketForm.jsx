
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  FileUp,
  Ticket,
  FileText,
  Tag,
  AlertCircle,
  MessageSquareText,
  Paperclip,
} from "lucide-react";

import {
  card,
  input,
  primaryBtn,
  secondaryBtn,
} from "../../components/portalStyles";

import { categories, priorities } from "../data";

export default function TicketForm({ onSubmit, onBack }) {
  const [form, setForm] = useState({
    subject: "",
    category: categories[0],
    priority: "Medium",
    description: "",
    file: "",
  });

  const [error, setError] = useState("");

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.subject.trim() || !form.description.trim()) {
      return setError("Subject and description are required.");
    }

    onSubmit(form);
  }

  return (
    <div className="w-full max-w-3xl mx-auto min-w-0 animate-fade-up">

      <button
        type="button"
        onClick={onBack}
        className="group flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#9A5B3B] hover:text-[#F97316] mb-4 sm:mb-5 transition-all duration-300"
      >
        <ArrowLeft
          size={17}
          className="group-hover:-translate-x-1 transition-transform duration-300"
        />
        Back to Support Tickets
      </button>

      <form
        onSubmit={handleSubmit}
        className={`${card} dashboard-card relative overflow-hidden w-full min-w-0 p-4 sm:p-5 lg:p-7 grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 text-sm font-medium`}
      >

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#873B16] via-[#F97316] to-[#FDBA74]" />

        {/* Form Header */}

        <div className="lg:col-span-2 flex items-start sm:items-center gap-3 sm:gap-4 pb-4 sm:pb-5 border-b border-[#F3E5D9]">

          <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-[#FFF0E2] text-[#F97316] flex items-center justify-center">
            <Ticket size={23} />
          </div>

          <div className="min-w-0">
            <h2 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-[#873B16]">
              Create Support Ticket
            </h2>

            <p className="text-xs text-[#A17B66] mt-1 leading-relaxed">
              Submit your concern and our support team will assist you.
            </p>
          </div>

        </div>

        {/* Subject */}

        <label className="lg:col-span-2 block min-w-0 text-[#873B16]">
          <span className="flex items-center gap-2">
            <FileText size={16} className="text-[#F97316] shrink-0" />
            Subject
            <span className="text-[#F97316]">*</span>
          </span>

          <input
            name="subject"
            value={form.subject}
            onChange={change}
            placeholder="Enter your ticket subject"
            className={`${input} mt-2 w-full min-w-0`}
          />
        </label>

        {/* Category */}

        <label className="block min-w-0 text-[#873B16]">
          <span className="flex items-center gap-2">
            <Tag size={16} className="text-[#F97316] shrink-0" />
            Category
          </span>

          <select
            name="category"
            value={form.category}
            onChange={change}
            className={`${input} mt-2 w-full min-w-0 cursor-pointer`}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        {/* Priority */}

        <label className="block min-w-0 text-[#873B16]">
          <span className="flex items-center gap-2">
            <AlertCircle size={16} className="text-[#F97316] shrink-0" />
            Priority
          </span>

          <select
            name="priority"
            value={form.priority}
            onChange={change}
            className={`${input} mt-2 w-full min-w-0 cursor-pointer`}
          >
            {priorities.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>

        {/* Description */}

        <label className="lg:col-span-2 block min-w-0 text-[#873B16]">
          <span className="flex items-center gap-2">
            <MessageSquareText size={16} className="text-[#F97316] shrink-0" />
            Description
            <span className="text-[#F97316]">*</span>
          </span>

          <textarea
            name="description"
            rows={5}
            value={form.description}
            onChange={change}
            placeholder="Describe your issue in detail..."
            className={`${input} mt-2 w-full min-w-0 resize-y min-h-[130px]`}
          />
        </label>

        {/* Attachment */}

        <label className="lg:col-span-2 block min-w-0 text-[#873B16]">

          <span className="flex items-center gap-2">
            <Paperclip size={16} className="text-[#F97316] shrink-0" />
            Attachment
            <span className="text-xs font-normal text-[#A17B66]">
              (Optional)
            </span>
          </span>

          <div className="relative mt-2 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 rounded-xl border border-dashed border-[#FDBA74] bg-[#FFFBF7] px-3 sm:px-5 py-4 sm:py-5 transition-all duration-300 hover:bg-[#FFF3E8] hover:border-[#F97316]">

            <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-[#FFF0E2] border border-[#FED7AA] text-[#F97316] flex items-center justify-center">
              <FileUp size={23} />
            </div>

            <div className="min-w-0 flex-1 w-full text-center sm:text-left">
              <p className="text-sm font-semibold text-[#873B16]">
                Choose an attachment
              </p>

              <p className="text-xs text-[#A17B66] mt-1 break-all">
                {form.file || "Select a file to attach to your ticket"}
              </p>
            </div>

            <span className="shrink-0 text-xs font-semibold text-[#C2410C] bg-[#FFF0E2] border border-[#FED7AA] px-3 py-2 rounded-lg">
              Browse File
            </span>

            <input
              type="file"
              onChange={(e) =>
                setForm({
                  ...form,
                  file: e.target.files[0]?.name || "",
                })
              }
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />

          </div>

          <p className="inline-block max-w-full text-xs text-[#9A3412] bg-[#FFF0E2] border border-[#FED7AA] rounded-lg px-3 py-2 mt-3 font-medium leading-relaxed">
            Attach a relevant file to help explain your issue.
          </p>

        </label>

        {/* Validation */}

        {error && (
          <p
            role="alert"
            className="text-red-600 text-xs lg:col-span-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
          >
            {error}
          </p>
        )}

        {/* Actions */}

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 lg:col-span-2 pt-4 sm:pt-5 border-t border-[#F3E5D9]">

          <button
            type="button"
            onClick={onBack}
            className={`${secondaryBtn} w-full sm:w-auto justify-center`}
          >
            Cancel
          </button>

          <button
            type="submit"
            className={`${primaryBtn} w-full sm:w-auto justify-center`}
          >
            <Ticket size={16} />
            Submit Ticket
          </button>

        </div>

      </form>
    </div>
  );
}
