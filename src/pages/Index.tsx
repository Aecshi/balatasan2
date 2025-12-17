import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Cottages from "@/components/Cottages";
import Rentals from "@/components/Rentals";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Cottages />
      <Rentals />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;