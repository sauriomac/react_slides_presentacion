import React from 'react';
import Section from './Section';
import SectionDescription from './SectionDescription';
import CodeExample from './CodeExample';
import InteractiveExample from './InteractiveExample';

const SectionContent = ({ section, InteractiveComponent }) => {
  return (
    <Section id={`section-${section.id}`} title={section.title}>
      <SectionDescription description={section.description} />
      <CodeExample codeExample={section.codeExample} />
      <InteractiveExample InteractiveComponent={InteractiveComponent} />
    </Section>
  );
};

export default SectionContent;
