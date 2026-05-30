import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { SKILLS } from '../data';
import SectionLabel from './SectionLabel';
import SkillBar from './SkillBar';

export default function SkillsSection() {
  const [ref, inView] = useInView();
  const cats = [...new Set(SKILLS.map(s => s.cat))];
  const [activeCat, setActiveCat] = useState("All");
  const visible = activeCat === "All" ? SKILLS : SKILLS.filter(s => s.cat === activeCat);

  return (
    <section id="skills" ref={ref} className="section section-alt">
      <div className="section-container">
        <SectionLabel label="Technical Skills" index="02" inView={inView} />
        <div className="cat-filter">
          {["All", ...cats].map(c => (
            <button key={c} onClick={() => setActiveCat(c)} className={`cat-btn ${activeCat === c ? 'active' : ''}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="skills-grid">
          {visible.map((s, i) => (
            <SkillBar key={s.name} {...s} inView={inView} delay={i * 80} />
          ))}
        </div>
        <div className="marquee-wrap">
          <div className="marquee-title">Tech Stack</div>
          <div className="marquee-track">
            {["React.js", "Next.js", "Node.js", "MongoDB", "Express", "Tailwind", "Firebase", "React Native", "Shopify", "Git", "REST API", "JavaScript"].concat(["React.js", "Next.js", "Node.js", "MongoDB", "Express", "Tailwind", "Firebase", "React Native", "Shopify", "Git", "REST API", "JavaScript"]).map((t, i) => (
              <div key={i} className="marquee-item">{t}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}