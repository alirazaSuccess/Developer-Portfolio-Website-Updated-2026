/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from 'react';
import '../App.css';

const Skills_Progress = ({
  text,
  percent,
  id,
  progressColor = '#000',
  bgColor = '#fff',
}) => {
  return (
    <div
      className="relative w-[160px] h-[160px] flex items-center justify-center rounded-full"
    >
      <svg
        width="160"
        height="160"
        aria-label={`${text} skill progress`}
        role="img"
      >
        {/* Background Circle */}
        <circle
          cx="80"
          cy="80"
          r="60"
          stroke={bgColor}
          strokeWidth="20"
          fill="none"
        />
        {/* Progress Circle */}
        <circle
          id={id}
          cx="80"
          cy="80"
          r="60"
          stroke={bgColor}
          strokeWidth="20"
          fill="none"
          strokeLinecap="round"
          style={{
            transition: 'stroke-dashoffset 0.7s ease',
            filter: 'drop-shadow(0 0 6px ' + progressColor + ')',
          }}
          transform="rotate(-90 80 80)" // Rotate the circle 90 degrees counterclockwise
        />
      </svg>


      {/* Inner Circle with Text and inner shadow for emerged effect */}
      <div
        className="absolute flex items-center justify-center rounded-full"
        style={{
          width: '100px',
          height: '100px',
          backgroundColor: '#1e293b',
          boxShadow: 'rgb(12 13 14) 4px 4px 8px inset, rgba(0, 0, 0, 0.8) -4px -4px 8px inset',
        }}
      >
        <span
          className="text-white font-bold text-xl select-none"
          aria-label={`${percent} percent`}
        >
          {percent}
        </span>
      </div>

      {/* Label Text */}
      <div
        className="absolute bottom-[-28px] w-full text-center"
      >
        <span className="text-white select-none text-[14px] font-thin text-dark">{text}</span>
      </div>
    </div>
  );
};

export default Skills_Progress;

