function Hero() {
  return (
    <section className="bg-green-50 py-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6">

        <div>
          <h1 className="text-5xl font-bold text-green-700">
            Your Health Is Our Priority
          </h1>

          <p className="mt-5 text-gray-600">
            Trusted healthcare with experienced doctors,
            modern facilities, and compassionate care.
          </p>

          <button className="mt-8 bg-green-700 text-white px-6 py-3 rounded-lg">
            Book Appointment
          </button>
        </div>

        <div className="text-center">
          <img
            src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600"
            alt="Doctor"
            className="rounded-2xl shadow-xl mx-auto"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;