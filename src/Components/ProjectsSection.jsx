import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { PROJECTS } from '../data';
import SectionLabel from './SectionLabel';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const [ref, inView] = useInView();
  const [filter, setFilter] = useState("All");
  const cats = ["All", "Web", "Client"];
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  return (
    <section id="projects" ref={ref} className="section section-alt">
      <div className="section-container">
        <SectionLabel label="Projects" index="04" inView={inView} />
        <div className="cat-filter">
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} className={`cat-btn ${filter === c ? 'active' : ''}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="grid-3">
          {visible.map((p, i) => <ProjectCard key={p.title} {...p} delay={i * 80} inView={inView} />)}
        </div>
      </div>
    </section>
  );
}