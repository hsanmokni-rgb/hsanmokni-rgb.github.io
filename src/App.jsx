import React, { useState, useEffect, useLayoutEffect, useCallback } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import DoorsSection from './components/DoorsSection';
import ProjectsDoorView from './components/ProjectsDoorView';
import TimelineSection from './components/TimelineSection';
import ContactSection from './components/ContactSection';
import ContactModal from './components/ContactModal';
import { DOORS } from './data/portfolioData';

export default function App() {
  const [activeDoor, setActiveDoor] = useState(null);
  const [isExitingDoor, setIsExitingDoor] = useState(false);
  const [returningDoorId, setReturningDoorId] = useState(null);
  const [externalTriggerDoorId, setExternalTriggerDoorId] = useState(null);
  const [isDarkZone, setIsDarkZone] = useState(false);
  const [heroIsDark, setHeroIsDark] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Detect whether viewport is over Hero (light unless toggled) or Dark sections
  useEffect(() => {
    if (activeDoor) {
      setIsDarkZone(true);
      return;
    }

    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setIsDarkZone(heroIsDark || rect.bottom <= 90);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeDoor, heroIsDark]);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleEnterDoor = useCallback((door) => {
    setIsExitingDoor(false);
    setActiveDoor(door);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackToDoors = useCallback(() => {
    if (!activeDoor || isExitingDoor) return;
    const lastDoorId = activeDoor.id;
    setIsExitingDoor(true);

    setTimeout(() => {
      setActiveDoor(null);
      setIsExitingDoor(false);
      setReturningDoorId(lastDoorId);
    }, 280);
  }, [activeDoor, isExitingDoor]);

  // Scroll immediately to the 4 doors section once main landing re-mounts on return
  useLayoutEffect(() => {
    if (!activeDoor && returningDoorId) {
      const doorsEl = document.getElementById('doors');
      if (doorsEl) {
        doorsEl.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }
  }, [activeDoor, returningDoorId]);

  const handleNavSelect = useCallback(
    (item) => {
      if (item.type === 'door') {
        const targetDoor = DOORS.find((d) => d.id === item.id);
        if (!targetDoor) return;

        if (activeDoor) {
          setActiveDoor(targetDoor);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          scrollToSection('doors');
          setExternalTriggerDoorId(targetDoor.id);
        }
        return;
      }

      // Section navigation
      if (activeDoor) {
        setActiveDoor(null);
        setIsExitingDoor(false);
        setTimeout(() => {
          scrollToSection(item.id);
        }, 80);
      } else {
        scrollToSection(item.id);
      }
    },
    [activeDoor, scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#0E1015] font-sans">
      <Header
        isDarkZone={isDarkZone}
        activeDoorId={activeDoor?.id || null}
        onNavSelect={handleNavSelect}
      />

      {activeDoor ? (
        <ProjectsDoorView
          key={`projects-${activeDoor.id}`}
          door={activeDoor}
          onBack={handleBackToDoors}
          isExiting={isExitingDoor}
        />
      ) : (
        <main key="main-landing">
          <HeroSection
            isDark={heroIsDark}
            onToggleTheme={() => setHeroIsDark((prev) => !prev)}
            onStartProject={() => setIsContactModalOpen(true)}
            onSeeWork={() => scrollToSection('doors')}
          />
          <DoorsSection
            onEnterDoor={handleEnterDoor}
            returningDoorId={returningDoorId}
            onReturnComplete={() => setReturningDoorId(null)}
            externalTriggerDoorId={externalTriggerDoorId}
            onExternalTriggerHandled={() => setExternalTriggerDoorId(null)}
          />
          <TimelineSection />
          <ContactSection onOpenModal={() => setIsContactModalOpen(true)} />
        </main>
      )}

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
    </div>
  );
}
