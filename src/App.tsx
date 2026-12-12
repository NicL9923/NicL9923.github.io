import { useCallback, useEffect, useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import CommandPalette from './components/controls/CommandPalette';
import Capabilities from './components/sections/Capabilities';
import Contact from './components/sections/Contact';
import Hero from './components/sections/Hero';
import SelectedWork from './components/sections/SelectedWork';
import TeamImpact from './components/sections/TeamImpact';
import SiteFooter from './components/SiteFooter';
import SiteHeader from './components/SiteHeader';

const navigate = (hash: string) => {
  // Native fragments preserve query parameters, history and CSS motion preferences.
  window.location.assign(hash);
};

const App = () => {
  useEffect(() => {
    document.documentElement.dataset.ready = 'true';
    return () => {
      delete document.documentElement.dataset.ready;
    };
  }, []);

  const [paletteOpen, setPaletteOpen] = useState(false);

  const openCommandPalette = useCallback(() => {
    setPaletteOpen(true);
  }, []);

  return (
    <>
      <AmbientBackground />
      <div id="top" tabIndex={-1} className="relative z-10 min-h-screen">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <SiteHeader onOpenCommandPalette={openCommandPalette} />
        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl px-4 pt-6 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8"
        >
          <div className="flex flex-col gap-20 sm:gap-24">
            <Hero />
            <Capabilities />
            <SelectedWork />
            <TeamImpact />
            <Contact />
          </div>
        </main>
        <SiteFooter />
      </div>

      <CommandPalette
        onNavigate={navigate}
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
      />
    </>
  );
};

export default App;
