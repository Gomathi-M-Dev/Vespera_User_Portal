
import { UserRound, Pencil } from "lucide-react";
import { card, input } from "../../components/portalStyles";

const fields = [
  { label: "Full name", name: "name", type: "text" },
  { label: "Email address", name: "email", type: "email" },
  { label: "Phone number", name: "phone", type: "tel" },
  { label: "Date of birth", name: "dob", type: "date" },
  { label: "Residential address", name: "address", type: "text" },
];

export default function ProfilePicture({
  profile,
  setProfile,
  isEditing,
  setError
}) {
  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "name") {
      if (!/^[\p{L}\p{M}\s'-]*$/u.test(value)) return;
      if (value.length > 100) return;
    }

    if (name === "phone") {
      if (!/^\d*$/.test(value) || value.length > 10) return;
    }

    if (name === "address") {
      if (value.length > 300) return;
    }

    setError("");
    setProfile({ ...profile, [name]: value });
  }

  function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setError("Only JPG and PNG images are allowed.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Image size must be below 2 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setError("");
      setProfile((prev) => ({ ...prev, photo: reader.result }));
    };

    reader.onerror = () => {
      setError("Unable to read the selected image.");
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className={`${card} dashboard-card animate-fade-up w-full min-w-0 p-4 sm:p-5 lg:p-6`}>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 sm:pb-6 border-b border-[#F3E5D9]">

        <div className="relative w-16 h-16 shrink-0">
          <div
            className="dashboard-icon w-16 h-16 rounded-full bg-[#FFF0E2] bg-cover bg-center flex items-center justify-center text-[#F97316] text-xl font-semibold"
            style={profile.photo ? { backgroundImage: `url(${profile.photo})` } : undefined}
          >
            {!profile.photo && <UserRound size={28} />}
          </div>

          <label
            className={`absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#F97316] text-white border-2 border-white flex items-center justify-center shadow-md transition-all duration-300 ${isEditing
                ? "cursor-pointer hover:bg-[#C2410C] hover:scale-110"
                : "opacity-50 cursor-not-allowed"
              }`}
          >
            <Pencil size={12} />

            <input
              type="file"
              accept="image/png,image/jpeg"
              onChange={handlePhoto}
              disabled={!isEditing}
              className="hidden"
            />
          </label>
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#873B16]">
            Profile Picture
          </h3>

          <p className="inline-block max-w-full text-xs text-[#9A3412] bg-[#FFF0E2] border border-[#FED7AA] rounded-lg px-3 py-2 mt-2 font-medium leading-relaxed">
            JPG or PNG, max 2 MB. Used across your portal header and support threads.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">

        {fields.map((field) => (
          <label
            key={field.name}
            className={`block min-w-0 text-sm font-medium text-[#873B16] ${field.name === "address" ? "md:col-span-2" : ""
              }`}
          >
            {field.label}

            <input
              type={field.type}
              name={field.name}
              value={profile[field.name] || ""}
              onChange={handleChange}
              disabled={!isEditing || field.name === "email"}
              max={field.name === "dob" ? new Date().toISOString().split("T")[0] : undefined}
              maxLength={
                field.name === "name" ? 100 :
                  field.name === "address" ? 300 : undefined
              }
              className={`${input} mt-2 w-full min-w-0 font-normal`}
            />
          </label>
        ))}

      </div>
    </div>
  );
}
