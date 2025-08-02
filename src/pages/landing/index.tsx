import React, { useState } from "react";

import Header from "../../components/landing/header";
import HeroSection from "../../components/landing/hero";
import Features from "../../components/landing/features";
import Statistics from "../../components/landing/statistics";
import Cta from "../../components/landing/cta";
import Footer from "../../components/landing/footer";
import TestimonialSection from "../../components/landing/testimonials";

const WiFiAdsLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <HeroSection />

      <Features />

      <Statistics />

      <TestimonialSection />

      <Cta />

      <Footer />
    </div>
  );
};

export default WiFiAdsLanding;
