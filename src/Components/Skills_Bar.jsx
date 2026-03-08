// eslint-disable-next-line no-unused-vars
import React from 'react'
import { FaCss3, FaDatabase, FaHtml5, FaMobileAlt, FaNodeJs, FaReact } from 'react-icons/fa';
import "../App.css"
import { FaShopify } from 'react-icons/fa6';

const skills = [
  { name: "HTML", icon: <FaHtml5 color='#00ff22' />, percent: 99 },
  { name: "CSS", icon: <FaCss3 color='#00ff22' />, percent: 98 },
  { name: "JavaScript", icon: <FaNodeJs color='#00ff22' />, percent: 95 },
  { name: "Shopify", icon: <FaShopify color='#00ff22' />, percent: 70 },
  { name: "React JS", icon: <FaReact color='#00ff22' />, percent: 90 },
  { name: "React Native", icon: <FaMobileAlt color='#00ff22' />, percent: 60 },
  { name: "Node JS - MongoDB", icon: <FaDatabase color='#00ff22' />, percent: 55 },
];

const Skills_Bar = () => {
  return (
    <div>
      <div className='space-y-2 skill_bar_main'>
        {skills.map((skill, index) => (
          <div key={index} className='p-1 rounded-md'>
            <div className='flex justify-between text-xs sm:text-sm mb-1'>
              <span className='text-white font-light flex items-center gap-2'>
                {skill.icon} <span className='text-dark'>{skill.name}</span>
              </span>
              <span className='text-white'>{skill.percent}%</span>
            </div>
            <div className='w-full h-3 border border-[#00ff22] rounded-lg bg-progress'>
              <div
                className='h-full bg-[#00ff22] rounded-lg skill-fill'
                style={{
                  '--skill-percent': `${skill.percent}%`,
                  width: `${skill.percent}%`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills_Bar;
