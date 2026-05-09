// src/pages/Step2.jsx

function Step2({ formData, handleChange, errors }) {
  return (
    <div className="space-y-5">

      {/* COLLEGE */}
      <div>
        <label className="block mb-2 font-medium">
          College Name
        </label>

        <input
          type="text"
          name="college"
          placeholder="Enter your college"
          value={formData.college}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {errors?.college && (
          <p className="text-red-500 text-sm mt-1">
            {errors.college}
          </p>
        )}
      </div>

      {/* DEGREE */}
      <div>
        <label className="block mb-2 font-medium">
          Degree
        </label>

        <input
          type="text"
          name="degree"
          placeholder="B.Sc Computer Science"
          value={formData.degree}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {errors?.degree && (
          <p className="text-red-500 text-sm mt-1">
            {errors.degree}
          </p>
        )}
      </div>

      {/* SKILLS */}
      <div>
        <label className="block mb-2 font-medium">
          Skills
        </label>

        <input
          type="text"
          name="skills"
          placeholder="React, JavaScript, Python..."
          value={formData.skills}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />
      </div>

    </div>
  );
}

export default Step2;