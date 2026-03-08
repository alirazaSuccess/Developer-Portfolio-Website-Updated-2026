// eslint-disable-next-line no-unused-vars
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Image_1 from '../assets/Images/Image_1.png';
import Image_2 from '../assets/Images/Image_2.jpg';
import Image_3 from '../assets/Images/Image_3.png';
import Image_4 from '../assets/Images/Image_4.png';
import '../App.css';

const projectsData = [
  {
    id: 1,
    category: 'personal',
    title: 'Delicious Restaurant',
    image: `${Image_1}`,
    link: 'https://court-restaurant.netlify.app/'
  },
  {
    id: 2,
    category: 'personal',
    title: 'Fashion Design',
    image: `${Image_2}`,
    link: 'https://fashion-design-web.netlify.app/'
  },
  {
    id: 3,
    category: 'personal',
    title: 'Construction Company',
    image: `${Image_3}`,
    link: 'https://construction-creative.netlify.app/'
  },
  {
    id: 4,
    category: 'Client',
    title: 'Users Block Chain',
    image: `${Image_4}`,
    link: 'https://www.fagworld.com/'
  },
];

const filterButtons = [
  { label: 'All', value: 'all' },
  { label: 'Personal', value: 'personal' },
  { label: 'Client', value: 'Client' },
];
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter(project => project.category === activeFilter);
  return (
    <section className="py-2 px-6 text-white" id='project'>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center text-[#00ff22]">PORTFOLIO</h2>
        <p className="text-sm text-center mb-6 text-dark">
          A modern, responsive portfolio website built to showcase my skills, projects, and expertise as a MERN Stack Developer.
        </p>

        {/* Filter Buttons */}
        <div className="flex justify-center space-x-2 mb-10">
          {filterButtons.map(btn => (
            <button
              key={btn.value}
              onClick={() => setActiveFilter(btn.value)}
              className={`px-4 py-1 rounded-full text-xs transition-colors duration-700
                ${activeFilter === btn.value ? 'bg-[#00ff22] text-[white] font-thin' : 'text-[#00ff22] hover:text-white hover:bg-[#14FF6aE8] border-[#00ff22] border-2 font-thin'}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-2 gap-1">
          {filteredProjects.map(project => (
            <Link
              key={project.id}
              to={project.link || "/"}
              className="relative bg-black rounded-lg overflow-hidden group hover:cursor-pointer block"
            >
              <div key={project.id} className="relative bg-[#000] rounded-lg overflow-hidden group hover:cursor-pointer">
                <img src={project.image} className="h-[250px] lg:h-[400px] object-cover transition-transform duration-500 group-hover:scale-105" />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-100 opacity-0 hover:opacity-80 transition-opacity duration-300 flex items-center justify-center">
                  <h3 className="text-white text-lg font-semibold uppercase text-center">{project.title || "Project Title"}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>


        {/* View All Button */}
        <div onClick={() => setActiveFilter('all')} className="mt-2 text-center">
          <button className="relative rounded-full mt-4 overflow-hidden border-2 border-[#00ff22] text-[#00ff22] group px-16 py-[3px]">
            <span className="absolute inset-0 bg-[#00ff22] scale-x-0 origin-left transition-transform duration-1000 group-hover:scale-x-100 z-0" />
            <span className="relative z-2 duration-1000 group-hover:text-white text-xs">View All</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
