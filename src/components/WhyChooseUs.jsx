function WhyChooseUs() {
  const reasons = [
    "Experienced Doctors",
    "24/7 Emergency",
    "Modern Equipment",
    "Affordable Treatment",
  ];

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow p-6 text-center"
            >
              <h3 className="text-xl font-semibold">
                ✅ {reason}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;