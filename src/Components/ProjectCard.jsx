import React, { useState } from 'react';
import Tag from './Tag';

export default function ProjectCard({ title, cat, year, desc, link, tags, color, delay, inView }) {
  const [hov, setHov] = useState(false);
  return (
    <div 
      onMouseOver={() => setHov(true)} 
      onMouseOut={() => setHov(false)} 
      className={`project-card ${inView ? 'visible' : 'hidden'} ${hov ? 'hovered' : ''}`}
      style={{ 
        transitionDelay: delay + "ms",
        borderColor: hov ? color + "60" : undefined,
        boxShadow: hov ? `0 16px 48px ${color}20` : "none"
      }}
    >
      <div className="project-bar" style={{ background: `linear-gradient(90deg,${color},${color}80)` }} />
      <div className="project-content">
        <div className="project-meta">
          <span className="project-meta-text">{cat} · {year}</span>
          {link && link !== "#" && (
            <a href={link} target="_blank" rel="noreferrer" className="project-live-link" style={{ color, border: `1px solid ${color}40` }}>
              ↗ Live
            </a>
          )}
        </div>
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{desc}</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tags.map(t => <Tag key={t} color={color}>{t}</Tag>)}
        </div>
      </div>
    </div>
  );
}