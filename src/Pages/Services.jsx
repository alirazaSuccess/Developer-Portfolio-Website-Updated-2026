/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import React from 'react';
import { FaDatabase } from 'react-icons/fa';
import { FaCode, FaMobileScreenButton } from 'react-icons/fa6';
import '../App.css';

const Work = () => {
  return (
    <div className="my-10 mx-2" id="work">
      <h2 className="text-[#00ff22] text-3xl font-bold text-center cursor-pointer">
        SERVICES
      </h2>

      {/* Grid Wrapper */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 mt-10 px-4">

        {/* Card 1 */}
        <div className="services relative group default-background overflow-hidden rounded-3xl h-[550px] border-3 border-[#00ff22]">
          <div className="absolute inset-0 service-filler z-0 rounded-3xl origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-1000 ease-in-out" />
          <div className="relative z-10 gap-3 p-8 h-full flex flex-col justify-center text-center service-text duration-1000">
            <div className="flex justify-center">
              <FaCode className="text-[#00ff22] text-7xl" />
            </div>
            <h2 className="text-[24px] md:text-[28px] font-semibold select-none">
              Website Development
            </h2>
            <p className="text-[12px] md:text-[15px] select-none">
              I specialize in building fast, responsive, and visually appealing websites using modern technologies like HTML, CSS, JavaScript, React.js and Next.js. Whether it's a dynamic web application or a clean business site, I craft scalable and SEO-friendly solutions that offer excellent performance, smooth user experience, and pixel-perfect design—tailored to your brand and business goals.
            </p>
            <div className="mt-4">
              <button className="relative rounded-full overflow-hidden border-2 border-[#00ff22] text-white px-7 py-[6px] bg-[#00ff22]">
                <span className="absolute inset-0 bg-[#00ff22] scale-x-0 origin-left transition-transform duration-1000 z-0" />
                <span className="relative z-10 text-xs group-hover/button:text-white duration-1000">Learn More</span>
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative group overflow-hidden default-background rounded-3xl h-[550px] border-3 border-[#00ff22]">
          <div className="absolute inset-0 service-filler z-0 rounded-3xl origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-1000 ease-in-out" />
          <div className="relative z-10 gap-3 p-8 h-full flex flex-col justify-center text-center service-text duration-1000">
            <div className="flex justify-center">
              <FaMobileScreenButton className="text-[#00ff22] text-7xl" />
            </div>
            <h2 className="text-[24px] md:text-[28px] font-semibold select-none">
              Mobile App Development
            </h2>
            <p className="text-[12px] md:text-[15px] select-none">
              I build modern, reliable, and user-friendly mobile applications tailored to your business goals. Whether for Android or iOS, each app is designed for performance, scalability, and a seamless user experience that aligns perfectly with your brand.
            </p>
            <div className="mt-4">
              <button className="relative rounded-full overflow-hidden border-2 border-[#00ff22] text-white px-7 py-[6px] bg-[#00ff22]">
                <span className="absolute inset-0 bg-[#00ff22] scale-x-0 origin-left transition-transform duration-1000 z-0" />
                <span className="relative z-10 text-xs group-hover/button:text-white duration-1000">Learn More</span>
              </button>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="relative group default-background overflow-hidden rounded-3xl h-[550px] border-3 border-[#00ff22]">
          <div className="absolute inset-0 service-filler z-0 rounded-3xl origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-1000 ease-in-out" />
          <div className="relative z-10 gap-3 p-8 h-full flex flex-col justify-center text-center service-text duration-1000">
            <div className="flex justify-center">
              <FaDatabase className="text-[#00ff22] text-7xl" />
            </div>
            <h2 className="text-[24px] md:text-[28px] font-semibold select-none">
              Shopify & E-commerce
            </h2>
            <p className="text-[12px] md:text-[15px] select-none">
              I am a professional website developer who builds modern, responsive, and user-friendly Shopify websites that strengthen your brand identity and boost sales. Whether it's setting up a store, full customization, or improving speed and performance — I deliver solutions at every stage that drive business growth and provide an exceptional user experience.
            </p>
            <div className="mt-4">
              <button className="relative rounded-full overflow-hidden border-2 border-[#00ff22] text-white px-7 py-[6px] bg-[#00ff22]">
                <span className="absolute inset-0 bg-[#00ff22] scale-x-0 origin-left transition-transform duration-1000 z-0" />
                <span className="relative z-10 text-xs group-hover/button:text-white duration-1000">Learn More</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Work;
