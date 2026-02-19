import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("/api/jobs/recommended")
      .then(res => setJobs(res.data));
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Recommended Jobs</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map(job => (
          <div key={job.id} className="bg-white p-5 rounded shadow">
            <h2 className="font-bold text-lg">{job.title}</h2>
            <p className="text-gray-500 mb-2">{job.location}</p>
            <span className={`px-2 py-1 rounded text-white ${
              job.match_score >= 70 ? "bg-green-500" :
              job.match_score >= 50 ? "bg-yellow-500" :
              "bg-gray-400"
            }`}>
              {job.match_score}% Match
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
