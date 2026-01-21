import Hero from "@/components/hero";
import FeaturedGallery from "@/components/featured-gallery";
import AboutSection from "@/components/about-section";
import ContactForm from "@/components/contact-form";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        title="Capturing the Wild"
        subtitle="Nature & Wildlife Photography"
        backgroundImage="/images/hero-bg.jpg"
      />

      {/* Featured Gallery */}
      <FeaturedGallery />

      {/* About Section */}
      <AboutSection />

      {/* Contact Section */}
      <ContactForm />
    </>
  );
}
