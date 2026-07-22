import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/layout/LoadingScreen';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { BackToTop } from './components/layout/BackToTop';
import { ReferModal } from './components/layout/ReferModal';
import { Footer } from './components/layout/Footer';
import { Divider } from './components/layout/Divider';

import { Hero } from './components/sections/Hero';
import { TrackRecord } from './components/sections/TrackRecord';
import { Partners } from './components/sections/Partners';
import { AccredianEdge } from './components/sections/AccredianEdge';
import { DomainExpertise } from './components/sections/DomainExpertise';
import { CourseSegmentation } from './components/sections/CourseSegmentation';
import { WhoShouldJoin } from './components/sections/WhoShouldJoin';
import { CATFramework } from './components/sections/CATFramework';
import { HowItWorks } from './components/sections/HowItWorks';
import { FAQ } from './components/sections/FAQ';
import { Testimonials } from './components/sections/Testimonials';
import { CTA } from './components/sections/CTA';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isReferModalOpen, setIsReferModalOpen] = useState(false);

  useEffect(() => {
    // Simulate brief initial splash loading animation for 1.2s
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      <ScrollProgress />

      <div className="min-h-screen bg-brand-bg text-brand-dark flex flex-col font-sans selection:bg-brand-primary selection:text-white">
        {/* Sticky Header Navigation */}
        <Navbar onOpenReferModal={() => setIsReferModalOpen(true)} />

        {/* Main Content Sections */}
        <main className="flex-grow">
          <Hero onOpenReferModal={() => setIsReferModalOpen(true)} />
          <TrackRecord />
          <Divider />
          <Partners />
          <Divider />
          <AccredianEdge />
          <Divider />
          <DomainExpertise />
          <Divider />
          <CourseSegmentation onOpenReferModal={() => setIsReferModalOpen(true)} />
          <Divider />
          <WhoShouldJoin />
          <Divider />
          <CATFramework />
          <Divider />
          <HowItWorks />
          <Divider />
          <Testimonials />
          <Divider />
          <FAQ />
          <CTA onOpenReferModal={() => setIsReferModalOpen(true)} />
        </main>

        {/* Enterprise Footer */}
        <Footer onOpenReferModal={() => setIsReferModalOpen(true)} />

        {/* Floating Action Button */}
        <BackToTop />

        {/* Bonus Interactive Referral Modal */}
        <ReferModal
          isOpen={isReferModalOpen}
          onClose={() => setIsReferModalOpen(false)}
        />
      </div>
    </>
  );
}

export default App;
