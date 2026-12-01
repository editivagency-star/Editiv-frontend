import Navbar from "../components/Navbar";
import HeroNew from "../components/HeroNew";
import LogoSlider from "../components/Logoslider";
import About from "../components/About";
import Services from "../components/Services";
import Results from "../components/Results";
import InstagramSection from "../components/InstagramSection";
import PricingSection from "../components/PricingSection";
import PortfolioGallery from "../components/PortfolioGallery";
import ServiceSection from "../components/ServiceSection";
import Testimonials from "../components/Testimonials";
import FounderSection from "../components/FounderSection";
import ScrollReveal from "../components/ScrollAnimations";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "../config/siteConfig";
import { usePageMeta } from "../utils/usePageMeta";

export default function Home() {
  usePageMeta({
    title: "Editiv Agency | Performance Marketing, Video Editing & Social Media Growth Studio",
    description:
      "Editiv Agency is a performance marketing, video editing, graphic design, and social media growth studio in Agartala helping modern brands achieve measurable growth.",
  });

  return (
    <>
      <Navbar />

      <main>
        <HeroNew />

        <LogoSlider />

        <hr className="section-divider" />

        <About />

        <hr className="section-divider" />

        <Services />

        <hr className="section-divider" />

        <Results />

        <ScrollReveal animation="fade-up">
          <InstagramSection />
        </ScrollReveal>

        <hr className="section-divider" />

        <ScrollReveal animation="fade-up">
          <PricingSection />
        </ScrollReveal>

        <hr className="section-divider" />

        <section id="portfolio">
          <ScrollReveal animation="fade-up">
            <PortfolioGallery />
          </ScrollReveal>
        </section>

        <hr className="section-divider" />

        <ScrollReveal animation="fade-up">
          <ServiceSection />
        </ScrollReveal>

        <ScrollReveal animation="fade-up">
          <Testimonials />
        </ScrollReveal>

        <hr className="section-divider" />

        <section id="contact">
          <ScrollReveal animation="fade-up">
            <FounderSection />
          </ScrollReveal>
        </section>
      </main>

      <a
        href={buildWhatsAppUrl("Hi Editiv Agency! I want to book a call.")}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="whatsapp-icon" />
      </a>
    </>
  );
}
