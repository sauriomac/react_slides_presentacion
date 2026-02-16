import React, { useState } from 'react';
import SectionContent from './SectionContent';
import SectionNavigation from './SectionNavigation';
import allSections from '../data/sections';
import ejemploComponents from './InteractiveExamples/loader';
import '../styles/MainContent.css';

const MainContent = () => {
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const currentSection = allSections[currentSectionIndex];
  const InteractiveComponent = ejemploComponents[currentSection.id];

  const handlePrevious = () => {
    setCurrentSectionIndex(prev => (prev > 0 ? prev - 1 : allSections.length - 1));
  };

  const handleNext = () => {
    setCurrentSectionIndex(prev => (prev < allSections.length - 1 ? prev + 1 : 0));
  };

  const handleJumpToSection = (index) => {
    setCurrentSectionIndex(index);
  };

  return (
    <main className="main-content">
      <SectionContent section={currentSection} InteractiveComponent={InteractiveComponent} />
      <SectionNavigation 
        currentSectionIndex={currentSectionIndex}
        onJumpToSection={handleJumpToSection}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
    </main>
  );
};

export default MainContent;
