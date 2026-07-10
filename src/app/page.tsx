import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Process from "@/components/sections/Process";
import Industries from "@/components/sections/Industries";
import Testimonials from "@/components/sections/Testimonials";
import Insights from "@/components/sections/Insights";
import Contact from "@/components/sections/Contact";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import BottomCTA from "@/components/sections/BottomCTA";
import Footer from "@/components/layout/Footer";
import Quote from "@/components/sections/Quote";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col w-full overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Quote />
      <About />
      <Services />
      <WhyChooseUs />
      <Process />
      <Industries />
      <Testimonials />
      <Insights />
      <Contact />
      <Pricing />
      <FAQ />
      <BottomCTA />
      <Footer />
    </main>
  );
}
