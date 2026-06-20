import { FaRobot, FaBrain, FaLaptopCode, FaCertificate } from "react-icons/fa";

const features = [
  {
    title: "Hands-on Robotics",
    icon: <FaRobot />,
  },
  {
    title: "Learn AI Concepts",
    icon: <FaBrain />,
  },
  {
    title: "Interactive Projects",
    icon: <FaLaptopCode />,
  },
  {
    title: "Certificate of Completion",
    icon: <FaCertificate />,
  },
];

const WhyJoin = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Join This Workshop?
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-orange-50 border border-orange-100 rounded-3xl p-6 text-center hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <div className="text-4xl text-orange-500 mb-4 flex justify-center">
                {feature.icon}
              </div>

              <h3 className="font-semibold">{feature.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
