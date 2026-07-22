function FAQ() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">

          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">
              How do I book an appointment?
            </h3>

            <p className="mt-2 text-gray-600">
              Click the "Book Appointment" button and fill out the appointment form.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">
              Are emergency services available?
            </h3>

            <p className="mt-2 text-gray-600">
              Yes, our emergency department operates 24 hours a day.
            </p>
          </div>

          <div className="bg-white p-5 rounded-lg shadow">
            <h3 className="font-bold">
              Do you accept health insurance?
            </h3>

            <p className="mt-2 text-gray-600">
              Yes, we accept most major health insurance providers.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default FAQ;