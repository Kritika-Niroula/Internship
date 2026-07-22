import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import FeaturedDoctors from "./components/FeaturedDoctors";
import WhyChooseUs from "./components/WhyChooseUs";
import Statistics from "./components/Statistics";
import AppointmentCTA from "./components/AppointmentCTA";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <FeaturedDoctors />
      <WhyChooseUs />
      <Statistics />
      <AppointmentCTA />
      <Testimonials />
      <Gallery />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;