
import { Pencil } from "lucide-react";
import { primaryBtn, secondaryBtn } from "../../components/portalStyles";

export default function ProfileInformation({
  profie,
  setProfile,
  isEditing,
  onEdit,
  onSave,
  onCancel
}) {
  return (
    <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6 sm:mb-7 animate-fade-up min-w-0">

      <div className="min-w-0">
        <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#873B16]">
          Personal Information
        </h2>

        <p className="text-xs sm:text-sm text-[#A17B66] mt-1 leading-relaxed">
          Keep your contact details and residential address up to date for account verification.
        </p>
      </div>

      {isEditing ? (
        <div className="flex flex-col xs:flex-row gap-2 w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={onCancel}
            className={`${secondaryBtn} w-full sm:w-auto`}
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onSave}
            className={`${primaryBtn} w-full sm:w-auto`}
          >
            Save Changes
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={onEdit}
          className={`${primaryBtn} w-full sm:w-auto shrink-0`}
        >
          <Pencil size={15} />
          Edit Profile
        </button>
      )}

    </div>
  );
}
