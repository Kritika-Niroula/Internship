function Navbar() {
  return (
    <nav className="bg-green-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Medi<span className="text-yellow-300">Care</span>
        </h1>

        {/* Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li><a href="#" className="hover:text-yellow-300">Home</a></li>
          <li><a href="#services" className="hover:text-yellow-300">Services</a></li>
          <li><a href="#doctors" className="hover:text-yellow-300">Doctors</a></li>
          <li><a href="#gallery" className="hover:text-yellow-300">Gallery</a></li>
          <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
        </ul>

        {/* Button */}
        <button className="hidden md:block bg-white text-green-600 px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 hover:text-black transition">
          Book Now
        </button>

        {/* Mobile Menu Icon */}
        <button className="md:hidden text-3xl">
          ☰
        </button>
      </div>
    </nav>
  );
}

export default Navbar;