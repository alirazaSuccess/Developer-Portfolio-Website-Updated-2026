import { Link } from 'react-router-dom';
import Skills_Progrees from '../Components/Skills_Progrees';
import Skills_Bar from '../Components/Skills_Bar';
import '../App.css';

const Skills = () => {
  return (
    <div id='skills'>
      <div className='cursor-pointer my-10'>
        <h2 className='text-center font-bold text-[#00ff22] text-3xl'>SKILLS</h2>
      </div>
      <div className='flex justify-around flex-wrap skill-main gap-5'>
        {/* Skills Bars */}
        <Skills_Bar />
        {/* Skills Progress */}
        <div>
          <div className='flex flex-row gap-x-10 mb-10'>
            <Skills_Progrees text="Web Development" percent="95%" id="Circle" />
            <Skills_Progrees text="Mobile App Development" percent="60%" id="Circle_2" />
          </div>
          <div className='flex flex-row gap-x-10 my-4'>
            <Skills_Progrees text="Shopify" percent="70%" id="Circle_3" />
            <Skills_Progrees text="API Integration" percent="55%" id="Circle_4" />
          </div>
          {/* Download & Hire Button */}
          <div className='flex justify-center space-x-5 mt-12'>
            <Link to={"#contact"} onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} >
              <button className="relative rounded-full overflow-hidden border-2 border-[#00ff22] text-[#00ff22] group px-7 py-[6px] hover:bg-[#00ff22] duration-700">
                <span className="relative z-2 group-hover:text-white text-xs b">Hire Me</span>
              </button>
            </Link>
            <Link to={'https://aliraza-resume.netlify.app/'} target='_blank'>
              <button className="resume-btn relative rounded-full  overflow-hidden border-2 border-white border-black text-white group px-7 py-[6px]">
                <span className="absolute inset-0 bg-white scale-x-0 origin-left transition-transform duration-1000 group-hover:scale-x-100 z-0" />
                <span className="relative z-2 duration-1000 group-hover:text-[#000] text-xs">Resume</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Skills;
