import React from 'react';
import { useCounter } from '../hooks/useCounter';

export default function StatCounter({ value, suffix, label, inView }) {
  const count = useCounter(value, inView);
  return (
    <div className="stat-counter">
      <div className="stat-value">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}