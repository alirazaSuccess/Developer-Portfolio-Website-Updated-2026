import React, { useState } from 'react';
import Tag from './Tag';

export default function ServiceCard({ icon, title, desc, tags, delay, inView }) {
  const [hov, setHov] = useState(false);
  return (
    <div 
      onMouseOver={() => setHov(true)} 
      onMouseOut={() => setHov(false)} 
      className={`service-card ${inView ? 'visible' : 'hidden'} ${hov ? 'hovered' : ''}`}
      style={{ transitionDelay: delay + "ms" }}
    >
      <div className="service-icon">{icon}</div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{desc}</p>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {tags.map(t => <Tag key={t}>{t}</Tag>)}
      </div>
    </div>
  );
}