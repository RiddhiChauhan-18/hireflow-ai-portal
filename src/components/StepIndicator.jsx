function StepIndicator({ step }) {
  const steps = [
    "Personal",
    "Education",
    "Projects",
    "Resume",
    "Review"
  ];

  return (
    <div className="flex justify-between items-center mb-10">
      {steps.map((label, index) => {
        const stepNumber = index + 1;

        return (
          <div
            key={index}
            className="flex-1 flex flex-col items-center relative"
          >

            {/* LINE */}
            {index !== steps.length - 1 && (
              <div className="absolute top-4 left-1/2 w-full h-1 bg-gray-300 -z-10" />
            )}

            {/* CIRCLE */}
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300
              ${
                step >= stepNumber
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {stepNumber}
            </div>

            {/* LABEL */}
            <span className="mt-2 text-sm text-gray-700">
              {label}
            </span>

          </div>
        );
      })}
    </div>
  );
}

export default StepIndicator;