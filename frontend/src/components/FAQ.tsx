import { useState } from "react";

const faqs = [
  {
    question: "Do I need any coding experience?",
    answer: "No, beginners are welcome.",
  },
  {
    question: "Will recordings be available?",
    answer: "Yes, every session will be recorded.",
  },
  {
    question: "What device is required?",
    answer: "A laptop or desktop with internet access.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">FAQs</h2>

        {faqs.map((faq, index) => (
          <div key={index} className="bg-white mb-4 rounded-2xl shadow">
            <button
              onClick={() => setOpen(open === index ? null : index)}
              className="w-full text-left p-5 font-semibold"
            >
              {faq.question}
            </button>

            {open === index && (
              <p className="px-5 pb-5 text-gray-600">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
