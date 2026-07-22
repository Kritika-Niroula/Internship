function Footer() {
  return (
    <footer id="contact" className="bg-green-800 text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="text-2xl font-bold">
            HealthCare+
          </h2>

          <p className="mt-3">
            Caring for your health with trusted doctors and modern medical facilities.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li>Home</li>
            <li>Services</li>
            <li>Doctors</li>
            <li>Gallery</li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">
            Contact
          </h3>

          <p>Email: healthcare@gmail.com</p>
          <p>Phone: +977-9800000000</p>
          <p>Kathmandu, Nepal</p>
        </div>

      </div>

      <hr className="my-8 border-green-600" />

      <p className="text-center">
        © 2026 HealthCare+. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;