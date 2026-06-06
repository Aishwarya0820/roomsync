import Navbar from "../components/NavBar";
import Hero from "../components/Hero";
import Explore from "../components/Explore";
import Listings from "../components/Listings";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import WhyChoose from "../components/WhyChoose";

import Categories from "../components/Categories";
import PromoBanner from "../components/PromoBanner";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <PromoBanner />
      <Explore />
      <Listings />
       <WhyChoose />
      <CTA />
      <Footer />
     
    </>
  );
}

export default Home;