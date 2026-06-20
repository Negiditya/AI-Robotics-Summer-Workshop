import { useState } from "react";
import toast from "react-hot-toast";
import { submitEnquiry } from "../services/enquiryApi.ts";

const RegistrationForm = () => {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      return toast.error("Please fill all fields");
    }

    try {
      setLoading(true);

      const res = await submitEnquiry(formData);

      toast.success(res.message);

      setFormData({
        name: "",
        email: "",
        phone: "",
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to submit form",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="register" className="py-20 px-6 bg-white">
      <div className="max-w-xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">Register Now</h2>
        <p className="text-center text-gray-600 mb-8">
          Secure your seat today and begin your AI & Robotics journey.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-3xl p-8"
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl mb-4"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl mb-4"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border p-4 rounded-xl mb-6"
          />

          <button
            disabled={loading}
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-semibold"
          >
            {loading ? "Submitting..." : "Register"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default RegistrationForm;
