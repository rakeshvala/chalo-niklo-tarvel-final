import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { DestinationsGrid } from "@/components/DestinationsGrid";
import { BookingForm } from "@/components/BookingForm";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <DestinationsGrid />
        <BookingForm />
        <FeaturesSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
