function Services() {
  const services = [
    "General Checkup",
    "Cardiology",
    "Dental Care",
    "Pediatrics",
    "Emergency Care",
    "Laboratory",
  ];

  return (
    <section id="services" className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow hover:shadow-lg text-center"
            >
              <h3 className="text-xl font-semibold">{service}</h3>
              <p className="text-gray-600 mt-3">
                Professional healthcare service with experienced specialists.
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;