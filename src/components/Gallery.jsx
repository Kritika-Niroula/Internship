function Gallery() {
  return (
    <section id="gallery" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
          Clinic Gallery
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="bg-green-100 h-40 rounded-lg flex items-center justify-center font-semibold">
            Reception
          </div>

          <div className="bg-green-100 h-40 rounded-lg flex items-center justify-center font-semibold">
            ICU
          </div>

          <div className="bg-green-100 h-40 rounded-lg flex items-center justify-center font-semibold">
            Laboratory
          </div>

          <div className="bg-green-100 h-40 rounded-lg flex items-center justify-center font-semibold">
            Pharmacy
          </div>

        </div>

      </div>
    </section>
  );
}

export default Gallery;