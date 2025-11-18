"use client";
import { useState } from "react";

export default function BasicInfoDisplay({ memberInfo }) {
  const [isEditing, setIsEditing] = useState(false);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getGender = (gender) => {
    if (gender === "M") return "Male";
    if (gender === "F") return "Female";
    return "";
  };

  return (
    <div className="content with-padding p-4">
        <div className="flex flex-col sm:flex-row gap-4 items-start">
            {/* Avatar */}
            <div className="sm:w-auto mx-auto sm:mx-0">
                <div className="relative w-24 h-24 mx-auto sm:mx-0 rounded-full overflow-hidden border border-gray-300 avatar-wrapper">
                <img
                    src={"/images/default-avatar.png"}
                    alt="Avatar"
                    className="object-cover w-full h-full rounded-full"
                />
                <button
                    className="absolute bottom-0 right-0 bg-white text-primary border rounded-full p-1 shadow-sm hover:bg-primary hover:text-white transition"
                    title="Change avatar"
                >
                    <i className="ri-pencil-fill text-sm"></i>
                </button>
                </div>
            </div>

            <div className="row grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="col-md-6">
                    <div className="submit-field">
                    <p className="small text-muted mb-1 text-gray-500 text-sm">Name</p>
                    <p className="text-gray-800 font-medium capitalize">
                        {memberInfo?.member_name || "-"}
                    </p>
                    </div>
                </div>

                {/* DOB */}
                <div className="col-md-6">
                    <div className="submit-field">
                    <p className="small text-muted mb-1 text-gray-500 text-sm">DOB</p>
                    <p className="text-gray-800 font-medium">
                        {formatDate(memberInfo?.dob)}
                    </p>
                    </div>
                </div>

                {/* Nationality */}
                <div className="col-md-6">
                    <div className="submit-field">
                    <p className="small text-muted mb-1 text-gray-500 text-sm">
                        Nationality
                    </p>
                    <p className="text-gray-800 font-medium">
                        {memberInfo?.member_nationality || "-"}
                    </p>
                    </div>
                </div>

                {/* Gender */}
                <div className="col-md-6">
                    <div className="submit-field">
                    <p className="small text-muted mb-1 text-gray-500 text-sm">Gender</p>
                    <p className="text-gray-800 font-medium">
                        {getGender(memberInfo?.gender)}
                    </p>
                    </div>
                </div>
            </div>

        </div>
    </div>

  );
}
