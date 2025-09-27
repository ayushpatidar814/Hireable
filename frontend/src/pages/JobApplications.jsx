import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios.js";

export default function JobApplications() {
  const { jobId } = useParams(); // get jobId from route
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!jobId) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch job details
        const jobRes = await API.get(`/jobs/${jobId}`);
        setJob(jobRes.data.data);

        // Fetch applications for this job
        const appRes = await API.get(`/applications/jobs/${jobId}`);
        setApplications(appRes.data.data);
      } catch (err) {
        alert(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [jobId]);

  if (loading)
    return <div className="text-center mt-10">Loading applicants...</div>;

  if (!job) return <div className="text-center mt-10">Job not found.</div>;

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-4">{job.title} - Applicants</h1>
      <p className="text-gray-700 mb-6">{job.company} | {job.location}</p>

      {applications.length === 0 ? (
        <p className="text-gray-500">No applications yet.</p>
      ) : (
        <div className="space-y-4">
          {applications.map(app => (
            <div key={app._id} className="border p-3 rounded shadow">
              <p><strong>Name:</strong> {app.applicant?.fullName}</p>
              <p><strong>Email:</strong> {app.applicant?.email}</p>
              <a
                href={app.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                View Resume
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
