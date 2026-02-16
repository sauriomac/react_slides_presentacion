import React from 'react';
import NumberNavigation from './NumberNavigation';

const SectionNavigation = ({ currentSectionIndex, onJumpToSection, onPrevious, onNext }) => {
  return (
    <div className="section-navigation">
      <NumberNavigation 
        currentSectionIndex={currentSectionIndex}
        onJumpToSection={onJumpToSection}
        onPrevious={onPrevious}
        onNext={onNext}
      />
    </div>
  );
};

export default SectionNavigation;
