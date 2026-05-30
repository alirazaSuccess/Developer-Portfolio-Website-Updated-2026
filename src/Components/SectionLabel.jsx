import React from 'react';

export default function SectionLabel({ label, index, inView }) {
  return (
    <div className={`section-label ${inView ? 'visible' : 'hidden'}`}>
      <div className="section-label-top">
        <span className="section-label-index">{index} /</span>
        <div className="section-label-line" />
      </div>
      <h2 className="section-label-title">{label}</h2>
    </div>
  );
}