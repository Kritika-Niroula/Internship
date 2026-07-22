function Statistics() {
  const stats = [
    { number: "50+", title: "Doctors" },
    { number: "10K+", title: "Patients" },
    { number: "20+", title: "Departments" },
    { number: "15+", title: "Years Experience" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          Our Statistics
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-green-700 text-white rounded-xl p-8 text-center"
            >
              <h3 className="text-4xl font-bold">{item.number}</h3>
              <p className="mt-2">{item.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Statistics;