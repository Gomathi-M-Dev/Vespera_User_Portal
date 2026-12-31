
"use client";

import { useEffect, useState } from "react";
import ProfileInformation from "./components/ProfileInformation";
import ProfilePicture from "./components/ProfilePicture";
import PasswordSecurity from "./components/PasswordSecurity";
import DashboardLayout from "../components/DashboardLayout";

const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  address: "",
  photo: "",
};

export default function ProfilePage() {
  const [saved, setSaved] = useState(emptyProfile);
  const [draft, setDraft] = useState(emptyProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const token = sessionStorage.getItem("token");

        const response = await fetch("http://localhost:5000/api/profile", {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch profile");
        }

        setSaved(data.profile);
        setDraft(data.profile);

      } catch (error) {
        setError(error.message);

      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  function startEditing() {
    setDraft(saved);
    setIsEditing(true);
  }

  function cancel() {
    setDraft(saved);
    setError("");
    setIsEditing(false);
  }

  async function save() {
    const name = draft.name.trim();
    const email = draft.email.trim();
    const phone = draft.phone.trim();
    const address = draft.address.trim();

    if (!name || !email || !phone || !draft.dob || !address) {
      return setError("Please fill in all required fields.");
    }

    if (!/^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u.test(name)) {
      return setError("Enter a valid name using letters only.");
    }

    if (name.length < 2 || name.length > 100) {
      return setError("Name must contain 2 to 100 characters.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return setError("Enter a valid email address.");
    }

    if (!/^\d{10}$/.test(phone)) {
      return setError("Phone number must contain exactly 10 digits.");
    }

    const dob = new Date(`${draft.dob}T00:00:00`);

    if (Number.isNaN(dob.getTime())) {
      return setError("Enter a valid date of birth.");
    }

    if (dob > new Date()) {
      return setError("Date of birth cannot be in the future.");
    }

    if (address.length < 5 || address.length > 300) {
      return setError("Address must contain 5 to 300 characters.");
    }

    try {
      const token = sessionStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          phone,
          dob: draft.dob,
          address,
          photo: draft.photo,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile.");
      }

      const updatedProfile = {
        ...draft,
        name,
        email,
        phone,
        address,
      };

      setSaved(updatedProfile);
      setDraft(updatedProfile);

      window.dispatchEvent(new Event("profileUpdated"));

      setError("");
      setIsEditing(false);

    } catch (error) {
      setError(error.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <DashboardLayout>
      <div className="mx-auto w-full max-w-5xl min-w-0 font-body text-[#873B16] animate-dashboard">

        {/* Profile Header */}
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-[#FED7AA] bg-gradient-to-r from-[#FFF1E6] via-[#FFF7ED] to-[#FFE2C7] p-4 sm:p-6 lg:p-7 mb-5 sm:mb-7 lg:mb-8 shadow-sm animate-fade-up">

          <div className="absolute -right-10 -top-16 w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-[#FDBA74]/20 blur-2xl" />

          <div className="relative z-10">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#873B16]">
              My Profile
            </h1>

            <p className="mt-2 text-xs sm:text-sm text-[#9A5B3B] max-w-md leading-relaxed">
              Manage your personal information and account security.
            </p>
          </div>

          <div className="absolute right-4 sm:right-8 bottom-1 sm:bottom-2 text-5xl sm:text-7xl font-bold text-[#F97316]/10 select-none">
            V
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <p role="alert" className="mb-4 text-xs sm:text-sm text-red-600 break-words">
            {error}
          </p>
        )}

        {/* Profile Information */}
        {loading ? (
          <p className="text-sm text-[#9A5B3B] py-4">
            Loading profile...
          </p>
        ) : (
          <div className="animate-fade-up animation-delay-100">
            <ProfileInformation
              profile={isEditing ? draft : saved}
              setProfile={setDraft}
              isEditing={isEditing}
              onEdit={startEditing}
              onSave={save}
              onCancel={cancel}
            />
          </div>
        )}

        {/* Profile Picture and Details */}
        {!loading && (
          <div className="mt-4 sm:mt-5 animate-fade-up animation-delay-200">
            <ProfilePicture
              profile={isEditing ? draft : saved}
              setProfile={setDraft}
              isEditing={isEditing}
              setError={setError}
            />
          </div>
        )}

        {/* Password Security */}
        <div className="mt-5 sm:mt-6 animate-fade-up animation-delay-300">
          <PasswordSecurity />
        </div>

      </div>
    </DashboardLayout>
  );
}
