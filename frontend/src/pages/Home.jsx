import React, { useEffect, useState } from "react";
import API from "../api/axios.js";
import { Link } from "react-router-dom";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);

  // Fetch all jobs
  useEffect(() => {
    API.get("/jobs")
      .then(res => setJobs(res.data.data || []))
      .catch(err => alert(err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }, []);

  // Fetch logged-in user profile
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setUserLoading(false);
      return;
    }

    API.get("/users/profile", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setUser(res.data.data))
      .catch(err => console.log(err))
      .finally(() => setUserLoading(false));
  }, []);

  if (loading || userLoading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  // If no user is logged in, show available jobs
  if (!user) {
    return (
      <div className="max-w-5xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-6">Available Jobs</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs.map(job => (
            <div key={job._id} className="border p-4 rounded shadow hover:shadow-lg transition">
              <h2 className="text-xl font-bold">{job.title}</h2>
              <p className="text-gray-700">{job.company} | {job.location}</p>
              <Link
                to={`/jobs/${job._id}`}
                className="mt-2 inline-block text-blue-600 hover:underline"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // If user is a recruiter, show their posted jobs
  if (user.role === "recruiter") {
    return (
      <div className="max-w-5xl mx-auto mt-10">
        <h1 className="text-4xl font-bold mb-6">Your Posted Jobs</h1>
        <Link
          to="/jobs/create"
          className="mb-6 inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Post a New Job
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {jobs
            .filter(job => job.createdBy._id === user._id)
            .map(job => (
              <div key={job._id} className="border p-4 rounded shadow hover:shadow-lg transition">
                <h2 className="text-xl font-bold">{job.title}</h2>
                <p className="text-gray-700">{job.location}</p>
                <Link
                  to={`/jobs/${job._id}/applications`}
                  className="mt-2 inline-block text-blue-600 hover:underline"
                >
                  View Applications
                </Link>
              </div>
            ))}
        </div>
      </div>
    );
  }

  // Otherwise, show jobs for logged-in candidates
  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h1 className="text-4xl font-bold mb-6">Available Jobs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map(job => (
          <div key={job._id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-xl font-bold">{job.title}</h2>
            <p className="text-gray-700">{job.company} | {job.location}</p>
            <Link
              to={`/jobs/${job._id}`}
              className="mt-2 inline-block text-blue-600 hover:underline"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
