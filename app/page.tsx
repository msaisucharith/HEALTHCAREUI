import Navbar from "@/components/Navbar";
import CareersHero from "@/components/CareersHero";
import WhyJoinCollege from "@/components/WhyJoinCollege";
import CareerCategories from "@/components/CareerCategories";
import HealthcareEducation from "@/components/HealthcareEducation";
import ProfileTabs from "@/components/ProfileTabs";
import ContactForm from "@/components/ContactForm";
import Accordion from "@/components/Accordion";
import FacilitySlider from "@/components/FacilitySlider";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <CareersHero />
      <WhyJoinCollege />
      <CareerCategories />
      <HealthcareEducation />
      <ProfileTabs />
      <ContactForm />
      <Accordion />
      <FacilitySlider />
      <CTABanner />
      <Footer />
    </>
  );
}
