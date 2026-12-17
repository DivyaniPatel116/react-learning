import Header from "../components/Header";
import HeroSection from '../components/HeroSection';
import FeaturesSection from "../components/FeaturesSection";
import HowItWorks from "../components/HowItWorks";
import PricingSection from "../components/PricingSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

const MotionPage = () => {
  return <>
    <div className='wrapper'>
      <Header />
      <>
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <PricingSection />
        <CTASection />
      </>
    </div>
    <Footer />
  </>;
};

export default MotionPage;