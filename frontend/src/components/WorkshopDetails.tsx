import {
  FaCalendarAlt,
  FaLaptop,
  FaRupeeSign,
  FaUserGraduate,
} from "react-icons/fa";

const details = [
  {
    title: "Age Group",
    value: "8–14 Years",
    icon: <FaUserGraduate />,
  },
  {
    title: "Duration",
    value: "4 Weeks",
    icon: <FaCalendarAlt />,
  },
  {
    title: "Mode",
    value: "Online",
    icon: <FaLaptop />,
  },
  {
    title: "Fee",
    value: "₹2,999",
    icon: <FaRupeeSign />,
  },
  {
    title: "Start Date",
    value: "15 July 2026",
    icon: <FaCalendarAlt />,
  },
];

const WorkshopDetails = () => {
  return (
    <section id="details" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Workshop Details
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {details.map((item) => (
            <div
              key={item.title}
              className="bg-white p-6 rounded-3xl shadow-md hover:-translate-y-1 hover:shadow-xl transition-all"
            >
              <div className="text-orange-500 text-3xl mb-4">{item.icon}</div>

              <h3 className="font-semibold text-lg">{item.title}</h3>

              <p className="text-gray-600">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkshopDetails;
