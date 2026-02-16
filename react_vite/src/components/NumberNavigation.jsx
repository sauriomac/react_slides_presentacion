import React from 'react';
import allSections from '../data/sections';

const NumberNavigation = ({ currentSectionIndex, onJumpToSection, onPrevious, onNext }) => {
  return (
    <div className="number-navigation">
      <button
        onClick={() => onJumpToSection(0)}
        className="nav-button"
      >
        ⟨⟨
      </button>

      <button
        onClick={onPrevious}
        className="nav-button"
      >
        ←
      </button>

      {Array.from({ length: 5 }).map((_, i) => {
        const index = currentSectionIndex - 2 + i;
        if (index < 0 || index >= allSections.length) return null;
        const section = allSections[index];
        const isActive = currentSectionIndex === index;

        return (
          <button
            key={section.id}
            onClick={() => onJumpToSection(index)}
            className={`nav-number ${isActive ? 'active' : ''}`}
          >
            {section.id}
          </button>
        );
      })}

      <button
        onClick={onNext}
        className="nav-button"
      >
        →
      </button>

      <button
        onClick={() => onJumpToSection(allSections.length - 1)}
        className="nav-button"
      >
        ⟩⟩
      </button>
    </div>
  );
};

export default NumberNavigation;
