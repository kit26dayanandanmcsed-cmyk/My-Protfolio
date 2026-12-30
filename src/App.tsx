import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackgroundFX } from './components/BackgroundFX';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HackathonsSection } from './components/HackathonsSection';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { SocialShowcaseSection } from './components/SocialShowcaseSection';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050507] text-slate-100">
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <BackgroundFX />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <HackathonsSection />
        <SocialShowcaseSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
