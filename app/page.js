import Header from "./_components/Header";
import Hero from "./_components/Hero";
import Services from "./_components/Services";
import Process from "./_components/Process";
import Routes from "./_components/Routes";
import WhyUs from "./_components/WhyUs";
import Testimonials from "./_components/Testimonials";
import Contact from "./_components/Contact";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Process />
        <Routes />
        <WhyUs />
        <Testimonials />
        <Contact />
   
      </main>
      <Footer />
      
    </>
  );
}
