// src/pages/Step5.jsx

function Step5({ formData }) {
  return (
    <div className="space-y-6">

      <h2 className="text-3xl font-bold mb-6">
        Review Application
      </h2>

      <div className="bg-gray-100 rounded-3xl p-8 space-y-4">

        <p>
          <strong>Full Name:</strong> {formData.fullName}
        </p>

        <p>
          <strong>Email:</strong> {formData.email}
        </p>

        <p>
          <strong>Phone:</strong> {formData.phone}
        </p>

        <p>
          <strong>College:</strong> {formData.college}
        </p>

        <p>
          <strong>Degree:</strong> {formData.degree}
        </p>

        <p>
          <strong>Skills:</strong> {formData.skills}
        </p>

        <p>
          <strong>Project:</strong> {formData.project}
        </p>

        <p>
          <strong>GitHub:</strong> {formData.github}
        </p>

        <p>
          <strong>LinkedIn:</strong> {formData.linkedin}
        </p>

      </div>

    </div>
  );
}

export default Step5;