import { useState } from "react";
import axios from "axios";

function PostJob() {
  const [form, setForm] = useState({
    title: "",
    skills: "",
    experience: "",
    location: ""
  });

  const handleSubmit = async () => {
    await axios.post("/api/jobs", form);
    alert("Job Posted!");
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Post New Job</h1>

      <input
        className="border p-2 w-full mb-4 rounded"
        placeholder="Job Title"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <input
        className="border p-2 w-full mb-4 rounded"
        placeholder="Skills Required"
        onChange={(e) => setForm({ ...form, skills: e.target.value })}
      />

      <input
        className="border p-2 w-full mb-4 rounded"
        placeholder="Experience Required"
        onChange={(e) => setForm({ ...form, experience: e.target.value })}
      />

      <input
        className="border p-2 w-full mb-4 rounded"
        placeholder="Location"
        onChange={(e) => setForm({ ...form, location: e.target.value })}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-6 py-2 rounded"
      >
        Publish Job
      </button>
    </div>
  );
}

export default PostJob;
