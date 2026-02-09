'use client';

import React, { useState } from 'react';

// Components
import HeroSection from '../../components/eid/HeroSection';
import HowItWorks from '../../components/eid/HowItWorks';
import EligibilitySection from '../../components/eid/EligibilitySection';
import HowToAvail from '../../components/eid/HowToAvail';
import TermsAccordion from '../../components/eid/TermsAccordion';
import FinalCTA from '../../components/eid/FinalCTA';
import Footer from '../../components/eid/Footer';

export default function EidOfferPage() {
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      {/* Hero Section */}
      <HeroSection />
      
      {/* How It Works */}
      <HowItWorks />
      
      {/* Eligibility Section */}
      <EligibilitySection />
      
      {/* How to Avail */}
      <HowToAvail />
      
      {/* Terms & Conditions */}
      <TermsAccordion isOpen={isTermsOpen} setIsOpen={setIsTermsOpen} />
      
      {/* Final CTA */}
      <FinalCTA />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}
