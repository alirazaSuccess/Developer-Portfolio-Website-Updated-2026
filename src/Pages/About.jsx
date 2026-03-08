/* eslint-disable react/no-unescaped-entities */
import Myimg from '../assets/Images/MYIMAGE2.png'
import '../App.css';

export const About = () => {

  const theme = localStorage.getItem("theme")

  return (
    <div id="about">
      {/* Title for Small Screens */}
      <span className="font-bold text-3xl flex justify-center lg:hidden text-dark">
        ABOUT <span className="text-[#00ff22]">&nbsp;ME</span>
      </span>
      <div className="p-8 lg:p-10 w-full justify-center items-center flex">
        {/* Main Section */}
        <div
          className="
          flex flex-col
          md:flex-row
          lg:items-start
          md:gap-10
          lg:gap-10
          lg:justify-center
          gap-[30px]
        "
        >
          {/* Image */}
          <div className="">
            <img
              src={Myimg}
              alt="Aliraza"
              className="
              w-full
              md:max-w-[420px]
              lg:max-w-[450px]
              h-auto
              shadow-lg
            "
            />
          </div>

          {/* Text Content */}
          <div
            className="
            flex flex-col
            lg:items-start
            lg:text-left
          "
          >
            {/* Title for Large Screens */}
            <span className="font-bold text-3xl hidden lg:flex lg:mb-6 text-dark">
              ABOUT<span className="text-[#00ff22]">&nbsp;ME</span>
            </span>

            {/* Personal Info */}
            <div className="space-y-5 md:space-y-6">
              {[
                { label: 'NAME', value: 'Aliraza' },
                { label: 'AGE', value: '21 Years' },
                { label: 'EMAIL', value: 'alirazamahar304@gmail.com' },
                { label: 'PHONE', value: '+923233209357' },
                { label: 'ADDRESS', value: 'Gulshan e Maymar, Karachi' }
              ].map((item, index) => (
                <div
                  key={index}
                  className="
                  flex
                  gap-4
                  text-white
                  font-medium
                "
                >
                  <span className="text-[#00ff22]  
                  text-[11px]
                  md:text-[12px]
                  lg:text-[14px]
                  xl:text-[16px]">
                    {item.label} :
                  </span>
                  <span className="font-thin    
                  text-[11px]     
                  md:text-[12px]
                  lg:text-[14px]
                  xl:text-[16px] text-dark">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Description */}
            <p
              className="
              text-dark
              font-thin
              text-[12px]
              md:text-[12px]
              lg:text-[14px]
              xl:text-[16px]
              mt-6
              leading-relaxed
              max-w-lg
            "
            >
              I am a dedicated and skilled MERN Stack Developer with over two years of hands-on experience in developing dynamic websites and mobile applications. My core strengths include clean coding, quick learning, smart working, consistency, and leadership.In today’s modern technological era, I effectively utilize Artificial Intelligence (AI) to accelerate bug fixing, streamline website development, and build modern, efficient digital solutions, helping improve both project speed and overall quality.
              <br />
              Additionally, I have gained nearly one year of experience managing and maintaining the official TRUE TRIBE (Paris) website, and this experience is currently ongoing. I am responsible for ensuring optimal website performance, security, and an excellent user experience.I collaborate closely with internal teams to implement content updates, enhance site functionality, and efficiently resolve technical issues, ensuring website stability and a seamless customer experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
