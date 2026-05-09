import { FaReact, FaWpforms, FaMobileAlt } from "react-icons/fa";

function Features() {
  const features = [
    {
      icon: <FaWpforms />,
      title: "Multi-Step Forms",
      desc: "Smooth and structured application process."
    },
    {
      icon: <FaReact />,
      title: "Built with React",
      desc: "Modern component-based frontend architecture."
    },
    {
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      desc: "Optimized for desktop and mobile devices."
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <h2 className="text-4xl font-bold text-center mb-14">
        Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
          >
            <div className="text-4xl text-blue-600 mb-4">
              {item.icon}
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              {item.title}
            </h3>

            <p className="text-gray-600">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;