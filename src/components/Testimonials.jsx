function Testimonials() {
  const reviews = [
    {
      name: "John Doe",
      review: "Amazing doctors and friendly staff."
    },
    {
      name: "Emily Smith",
      review: "Very clean hospital and excellent treatment."
    },
    {
      name: "David Brown",
      review: "Highly recommended for quality healthcare."
    }
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          What Our Patients Say
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow"
            >
              <h3 className="font-bold text-xl">
                {item.name}
              </h3>

              <p className="mt-4 text-gray-600">
                "{item.review}"
              </p>

              <p className="text-yellow-500 mt-4">
                ⭐⭐⭐⭐⭐
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;