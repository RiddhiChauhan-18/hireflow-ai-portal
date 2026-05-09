// src/App.jsx

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import Landing from "./pages/Landing";

import Step1 from "./pages/Step1";
import Step2 from "./pages/Step2";
import Step3 from "./pages/Step3";
import Step4 from "./pages/Step4";
import Step5 from "./pages/Step5";

import StepIndicator from "./components/StepIndicator";

function App() {
  const [started, setStarted] = useState(false);

  const [step, setStep] = useState(1);

  const [submitted, setSubmitted] = useState(false);

  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",

    college: "",
    degree: "",
    skills: "",

    project: "",
    github: "",
    linkedin: "",

    resume: null,
  });

  // LOAD SAVED DATA
  useEffect(() => {
    const savedData = localStorage.getItem("hireflowData");

    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  // AUTO SAVE
  useEffect(() => {
    localStorage.setItem(
      "hireflowData",
      JSON.stringify(formData)
    );
  }, [formData]);

  // HANDLE INPUTS
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // VALIDATION
  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.fullName.trim()) {
        newErrors.fullName = "Full name is required";
      }

      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      }

      if (!formData.phone.trim()) {
        newErrors.phone = "Phone number is required";
      }
    }

    if (step === 2) {
      if (!formData.college.trim()) {
        newErrors.college = "College is required";
      }

      if (!formData.degree.trim()) {
        newErrors.degree = "Degree is required";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // LANDING PAGE
  if (!started) {
    return <Landing startApp={() => setStarted(true)} />;
  }

  // SUCCESS SCREEN
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-blue-200 flex justify-center items-center p-6">

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-xl"
        >

          <h1 className="text-5xl mb-4">
            🎉
          </h1>

          <h2 className="text-4xl font-bold text-green-600 mb-4">
            Application Submitted!
          </h2>

          <p className="text-gray-600 text-lg">
            Thank you for applying through HireFlow.
            Our team will review your application shortly.
          </p>

          <button
            onClick={() => {
              setStarted(false);
              setSubmitted(false);
              setStep(1);

              toast.success("Welcome back 🚀");
            }}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl shadow-lg"
          >
            Back To Home
          </button>

        </motion.div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-200 flex justify-center items-center p-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl mx-auto bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl rounded-3xl p-10"
      >

        {/* TITLE */}
        <h1 className="text-4xl font-bold text-center mb-3 text-gray-800">
          Apply to HireFlow 🚀
        </h1>

        <p className="text-center text-gray-600 mb-10">
          Complete your smart application process
        </p>

        {/* STEP INDICATOR */}
        <StepIndicator step={step} />

        {/* FORM STEPS */}
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >

          {step === 1 && (
            <Step1
              formData={formData}
              handleChange={handleChange}
              errors={errors}
            />
          )}

          {step === 2 && (
            <Step2
              formData={formData}
              handleChange={handleChange}
              errors={errors}
            />
          )}

          {step === 3 && (
            <Step3
              formData={formData}
              handleChange={handleChange}
            />
          )}

          {step === 4 && (
            <Step4
              formData={formData}
              handleChange={handleChange}
            />
          )}

          {step === 5 && (
            <Step5
              formData={formData}
            />
          )}

        </motion.div>

        {/* BUTTONS */}
        <div className="flex justify-between mt-10">

          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="bg-gray-300 hover:bg-gray-400 px-8 py-3 rounded-2xl transition"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              onClick={() => {
                if (validateStep()) {
                  setStep(step + 1);
                } else {
                  toast.error(
                    "Please fill all required fields ❌"
                  );
                }
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl shadow-lg transition"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={() => {
                toast.success(
                  "Application submitted successfully 🚀"
                );

                localStorage.removeItem("hireflowData");

                setTimeout(() => {
                  setSubmitted(true);
                }, 1200);
              }}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-2xl shadow-lg transition"
            >
              Submit 🚀
            </button>
          )}

        </div>

      </motion.div>

    </div>
  );
}

export default App;