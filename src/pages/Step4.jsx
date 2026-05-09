// src/pages/Step4.jsx

function Step4({ handleChange }) {
  return (
    <div className="space-y-5">

      <div className="border-2 border-dashed border-blue-400 rounded-3xl p-10 text-center bg-blue-50">

        <h2 className="text-3xl font-bold mb-3">
          Upload Resume 📄
        </h2>

        <p className="text-gray-600 mb-6">
          Upload your latest resume or portfolio
        </p>

        <input
          type="file"
          name="resume"
          onChange={handleChange}
          className="w-full"
        />

      </div>

    </div>
  );
}

export default Step4;