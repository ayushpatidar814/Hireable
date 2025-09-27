import React, { useEffect, useState } from "react";
import API from "../api/axios.js";
import { useParams } from "react-router-dom";

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get(`/jobs/${id}`)
      .then(res => setJob(res.data.data))
      .catch(err => alert(err.response?.data?.message || err.message));
  }, [id]);

  const handleApply = async () => {
    if (!resume) return alert("Select resume");

    const formData = new FormData();
    formData.append("jobId", id);
    formData.append("resume", resume);

    try {
      setLoading(true);
      const res = await API.post("/applications", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.data.message || "Applied successfully");
      setResume(null); // reset file input
    } catch (err) {
      alert(err.response?.data?.message || err.message );
    } finally {
      setLoading(false);
    }
  };

  if (!job) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-3xl font-bold mb-2">{job.title}</h2>
      <p className="text-gray-700 mb-2">{job.company} | {job.location}</p>
      <textarea
        disabled
        value={job.description}
        className="w-full p-3 border rounded mb-4"
        rows={6}
      />
      <div className="mb-4">
        <input
          type="file"
          onChange={e => setResume(e.target.files[0])}
          placeholder="Upload your resume"
          className="border p-2 rounded w-full"
        />
      </div>
      <button
        onClick={handleApply}
        disabled={loading}
        className={`w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition ${
          loading ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {loading ? "Applying..." : "Apply Now"}
      </button>
    </div>
  );
}
