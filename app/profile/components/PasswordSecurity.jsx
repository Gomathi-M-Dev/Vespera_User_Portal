
"use client";

import { useState } from "react";
import { LockKeyhole, ArrowRight } from "lucide-react";
import {
  card,
  input,
  primaryBtn,
  secondaryBtn
} from "../../components/portalStyles";

const emptyForm = { current: "", next: "", confirm: "" };

export default function PasswordSecurity() {
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    if (form.next.length < 8) {
      return setMessage("New password needs at least 8 characters.");
    }

    if (form.next !== form.confirm) {
      return setMessage("New passwords do not match.");
    }

    try {
      setLoading(true);

      const token = sessionStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/auth/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword: form.current,
            newPassword: form.next,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update password");
      }

      setForm(emptyForm);
      setIsOpen(false);
      setMessage(data.message);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`${card} dashboard-card animate-fade-up p-4 sm:p-5 lg:p-6 mt-5 sm:mt-6 w-full min-w-0`}>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

        <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">

          <div className="dashboard-icon w-10 h-10 shrink-0 bg-[#FFF0E2] text-[#F97316] rounded-lg flex items-center justify-center">
            <LockKeyhole size={20} />
          </div>

          <div className="min-w-0">
            <h3 className="font-heading text-base sm:text-lg font-semibold text-[#873B16]">
              Password & Security
            </h3>

            <p className="text-xs sm:text-sm text-[#A17B66] mt-1 leading-relaxed">
              Last updated 42 days ago. Update your portal password regularly to keep your wallet secure.
            </p>
          </div>

        </div>

        <button
          type="button"
          onClick={() => {
            setIsOpen(!isOpen);
            setMessage("");
            setForm(emptyForm);
          }}
          className={`${secondaryBtn} w-full sm:w-auto shrink-0`}
        >
          {isOpen ? "Cancel" : "Change Password"}
          <ArrowRight size={15} />
        </button>

      </div>

      {isOpen && (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-3 mt-5 w-full max-w-md animate-fade-up"
        >

          {[
            ["current", "Current password"],
            ["next", "New password"],
            ["confirm", "Confirm new password"]
          ].map(([name, label]) => (
            <label
              key={name}
              className="text-sm text-[#873B16] font-medium min-w-0"
            >
              {label}

              <input
                type="password"
                required
                autoComplete={
                  name === "current"
                    ? "current-password"
                    : "new-password"
                }
                value={form[name]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [name]: e.target.value
                  })
                }
                className={`${input} mt-1`}
              />
            </label>
          ))}

          <button
            type="submit"
            disabled={loading}
            className={`${primaryBtn} w-full sm:w-auto mt-2 disabled:opacity-60 disabled:cursor-not-allowed`}
          >
            {loading ? "Updating..." : "Update Password"}
          </button>

        </form>
      )}

      {message && (
        <p
          role="status"
          className="mt-3 text-xs sm:text-sm text-[#C2410C] break-words"
        >
          {message}
        </p>
      )}

    </div>
  );
}
