import {useState} from 'react';
import {AmenitiesSection} from './components/AmenitiesSection';
import {ConfigurationsSection} from './components/ConfigurationsSection';
import {ContactLocationSection} from './components/ContactLocationSection';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {QuickContactDock} from './components/QuickContactDock';
import type {VillaConfiguration} from './data/villaData';

export default function App() {
  const [preferredConfig, setPreferredConfig] =
    useState<VillaConfiguration['id']>('5bhk');

  const handleSelectConfigForInquiry = (configId: VillaConfiguration['id']) => {
    setPreferredConfig(configId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141A17]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ConfigurationsSection
          onSelectConfigForInquiry={handleSelectConfigForInquiry}
        />
        <AmenitiesSection />
        <GallerySection />
        <ContactLocationSection preferredConfig={preferredConfig} />
      </main>
      <Footer />
      <QuickContactDock />
    </div>
  );
}
