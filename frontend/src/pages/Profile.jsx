import React, { useEffect, useState } from "react";
import API from "../api/axios.js";
import { FaEnvelope, FaUserTie, FaBriefcase, FaFileAlt } from "react-icons/fa";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/users/profile")
      .then(res => setUser(res.data.data))
      .catch(err => alert(err.response?.data?.message || err.message));
  }, []);

  if (!user)
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-gray-500 text-lg">Loading Profile...</div>
      </div>
    );

  const isRecruiter = user.role === "recruiter";

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
        {/* Gradient header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-6 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-4xl font-bold text-blue-600 mb-3 shadow-md">
            {user.fullName.charAt(0)}
          </div>
          <h2 className="text-2xl font-semibold text-white">{user.fullName}</h2>
          <p className="text-white/80">{isRecruiter ? "Recruiter" : "Candidate"}</p>
        </div>

        {/* Profile details */}
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <FaEnvelope className="text-blue-600" />
            <span className="text-gray-700 font-medium">{user.email}</span>
          </div>

          {isRecruiter ? (
            <>
              <div className="flex items-center gap-3">
                <FaBriefcase className="text-blue-600" />
                <span className="text-gray-700 font-medium">
                  {user.companyName || "Company not set"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaFileAlt className="text-blue-600" />
                <span className="text-gray-700 font-medium">
                  {user.jobsPosted || 0} Jobs Posted
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <FaFileAlt className="text-blue-600" />
                <span className="text-gray-700 font-medium">
                  {user.appliedJobs?.length || 0} Jobs Applied
                </span>
              </div>
            </>
          )}

          <button
            onClick={() => alert("Edit profile coming soon!")}
            className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
