// src/pages/Step1.jsx

function Step1({ formData, handleChange, errors }) {
  return (
    <div className="space-y-5">

      {/* FULL NAME */}
      <div>
        <label className="block mb-2 font-medium">
          Full Name
        </label>

        <input
          type="text"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {errors?.fullName && (
          <p className="text-red-500 text-sm mt-1">
            {errors.fullName}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <label className="block mb-2 font-medium">
          Email Address
        </label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {errors?.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email}
          </p>
        )}
      </div>

      {/* PHONE */}
      <div>
        <label className="block mb-2 font-medium">
          Phone Number
        </label>

        <input
          type="text"
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {errors?.phone && (
          <p className="text-red-500 text-sm mt-1">
            {errors.phone}
          </p>
        )}
      </div>

    </div>
  );
}

export default Step1;