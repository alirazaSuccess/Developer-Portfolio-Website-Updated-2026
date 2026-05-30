import React from 'react';

export default function Tag({ children, color = "#6366f1" }) {
  return (
    <span className="tag" style={{ background: color + "22", color, border: `1px solid ${color}44` }}>
      {children}
    </span>
  );
}