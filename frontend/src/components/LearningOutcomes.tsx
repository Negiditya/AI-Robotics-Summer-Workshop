const outcomes = [
  "Understand AI fundamentals",
  "Learn robotics concepts",
  "Build simple AI projects",
  "Work with sensors and automation",
  "Improve problem-solving skills",
];

const LearningOutcomes = () => {
  return (
    <section id="outcomes" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12">
          Learning Outcomes
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {outcomes.map((item) => (
            <div
              key={item}
              className="bg-orange-50 border border-orange-200 p-6 rounded-2xl"
            >
              ✓ {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;
