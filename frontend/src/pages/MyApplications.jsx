import React, { useEffect, useState } from "react";
import API from "../api/axios.js";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    API.get("/applications/my")
      .then(res => setApplications(res.data.data))
      .catch(err => alert(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6">My Applications</h1>

      {loading && <div className="text-center">Loading...</div>}

      {applications.length === 0 ? (
        <p>You haven’t applied to any jobs yet.</p>
      ) : (
        <div className="space-y-4">
          {applications.map(app => (
            <div key={app._id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-bold">{app.job?.title}</h2>
              <p className="text-gray-700">{app.job?.company} | {app.job?.location}</p>
              <a
                href={app.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                View Resume
              </a>
              {/* Optional: application status */}
              {app.status && <p><strong>Status:</strong> {app.status}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
