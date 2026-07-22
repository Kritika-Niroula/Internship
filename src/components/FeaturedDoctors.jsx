function FeaturedDoctors() {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialist: "Cardiologist",
    },
    {
      name: "Dr. Michael Brown",
      specialist: "Dentist",
    },
    {
      name: "Dr. Emily Davis",
      specialist: "Pediatrician",
    },
  ];

  return (
    <section id="doctors" className="py-16">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          Featured Doctors
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="border rounded-xl p-6 shadow hover:shadow-lg text-center"
            >
              <div className="w-24 h-24 rounded-full bg-green-200 mx-auto mb-5"></div>

              <h3 className="text-xl font-bold">{doctor.name}</h3>

              <p className="text-gray-600 mt-2">
                {doctor.specialist}
              </p>

              <button className="mt-5 bg-green-700 text-white px-5 py-2 rounded">
                Book
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedDoctors;