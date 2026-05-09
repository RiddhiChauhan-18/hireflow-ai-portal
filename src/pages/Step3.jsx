// src/pages/Step3.jsx

function Step3({ formData, handleChange }) {
  return (
    <div className="space-y-5">

      {/* PROJECT */}
      <div>
        <label className="block mb-2 font-medium">
          Project Title
        </label>

        <input
          type="text"
          name="project"
          placeholder="HireFlow"
          value={formData.project}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

      {/* GITHUB */}
      <div>
        <label className="block mb-2 font-medium">
          GitHub Link
        </label>

        <input
          type="text"
          name="github"
          placeholder="GitHub URL"
          value={formData.github}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

      {/* LINKEDIN */}
      <div>
        <label className="block mb-2 font-medium">
          LinkedIn Profile
        </label>

        <input
          type="text"
          name="linkedin"
          placeholder="LinkedIn URL"
          value={formData.linkedin}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

    </div>
  );
}

export default Step3;