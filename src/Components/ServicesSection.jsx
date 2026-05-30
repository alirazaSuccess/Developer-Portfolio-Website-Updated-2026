import React from 'react';
import { useInView } from '../hooks/useInView';
import { SERVICES } from '../data';
import SectionLabel from './SectionLabel';
import ServiceCard from './ServiceCard';

export default function ServicesSection() {
  const [ref, inView] = useInView();
  return (
    <section id="services" ref={ref} className="section">
      <div className="section-container">
        <SectionLabel label="Services" index="03" inView={inView} />
        <div className="grid-3">
          {SERVICES.map((s, i) => (
            <ServiceCard key={i} {...s} delay={i * 80} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}