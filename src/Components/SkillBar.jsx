import React, { useState, useEffect } from 'react';

export default function SkillBar({ name, level, inView, delay = 0 }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setWidth(level), delay);
      return () => clearTimeout(t);
    }
  }, [inView, level, delay]);
  
  return (
    <div className="skill-bar">
      <div className="skill-bar-top">
        <span className="skill-bar-name">{name}</span>
        <span className="skill-bar-level">{level}%</span>
      </div>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width: width + "%", transitionDelay: delay + "ms" }} />
      </div>
    </div>
  );
}