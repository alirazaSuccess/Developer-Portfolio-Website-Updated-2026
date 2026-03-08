/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/exhaustive-deps */
import '../App.css';
import { useEffect } from 'react';
import ScrollReveal from 'scrollreveal';
import { Contact } from './Contact';
import { Footer } from '../Components/Footer';
import { Navbar } from '../Components/Navbar';
import { About } from './About';
import Skills from './Skills';
import Work from './Services.jsx';
import { TypeAnimation } from 'react-type-animation';
import My_Img from '../assets/Images/MYIMAGE1.png'
import { FaArrowUp, FaLinkedinIn } from "react-icons/fa";
import { IoLogoGithub } from 'react-icons/io';
import { FaFacebookF } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import Projects from './Projects.jsx';
const Home = ({ theme, toggleTheme }) => {
    useEffect(() => {
        ScrollReveal().reveal('.reveal', {
            delay: 200,
            distance: '50px',
            origin: 'top',
            easing: 'ease-in-out',
            reset: true
        })
    });
    // Scroll to top Button Js code
    const scrollToTopBtn = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    useEffect(() => {
        const handleScroll = () => {
            const scrollToTopBtn = document.getElementById('scrollToTopBtn');
            if (window.scrollY > 100) {
                scrollToTopBtn.style.display = 'block';
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: "smooth" });
        }
    };
    return (
        <>
            <Navbar
                theme={theme}
                toggleTheme={toggleTheme}
                scrollToSection={scrollToSection}
            />
            <div id='home' className='Body'>
                <div className='py-20'>
                    <div className='Home_Main flex justify-evenly mx-6'>
                        <div className='w-[65%] text_Main flex flex-col justify-center'>
                            <div>
                                <h1 className='text-white font-bold text-3xl text-black dark:text-white text-dark'>HELLO!</h1>
                                <h1 className='text-white font-bold Text_Home'>I'm <span className='text-[#00ff22]'>ALIRAZA</span></h1>
                                <TypeAnimation
                                    className='Text_Home overscroll-contain'
                                    sequence={[
                                        'MERN STACK DEVELOPER',
                                        3000,
                                        'SHOPIFY DEVELOPER',
                                        3000,
                                        'ANDROID & iOS APP DEVELOPER',
                                        3000,
                                    ]}
                                    style={{ color: '#00ff22', fontWeight: 'bold', fontSize: '32px' }}
                                    repeat={Infinity}
                                />
                            </div>
                            <Link to={"#Projects"} onClick={() => scrollToSection("contact")}>
                                <button className="relative rounded-full mt-8 overflow-hidden border-2 border-[#00ff22] text-[#00ff22] group px-7 py-[6px]">
                                    <span className="absolute inset-0 bg-[#00ff22] scale-x-0 origin-left transition-transform duration-1000 group-hover:scale-x-100 z-0" />
                                    <span className="relative z-2 duration-1000 group-hover:text-white text-xs">Contact Me</span>
                                </button>
                            </Link>
                            <div className='flex space-x-6 mt-8'>
                                <Link to={"https://web.facebook.com/profile.php?id=100079454942001"} target='_blank'>
                                    <div className='flex justify-center items-center hover:scale-109 w-10 h-10 border-[#14FF6aE8] text-[#00ff22] rounded-md hover:text-white hover:bg-[#00ff22] border-[1px] hover:shadow-[#00ff22] duration-600'>
                                        <FaFacebookF fontSize={30} />
                                    </div>
                                </Link>
                                <Link to={"https://www.linkedin.com/in/aliraza-ahmed-677396323/"} target='_blank'>
                                    <div className='flex justify-center items-center hover:scale-109 w-10 h-10 border-[#00ff22] text-[#00ff22] rounded-md hover:text-white hover:bg-[#00ff22] border-[1px] hover:shadow-[#00ff22] duration-600'>
                                        <FaLinkedinIn
                                            fontSize={30} />
                                    </div>
                                </Link>
                                <Link to={"https://github.com/alirazaSuccess"} target='_blank'>
                                    <div className='flex justify-center items-center hover:scale-109 w-10 h-10 border-[#00ff22] text-[#00ff22] rounded-md hover:text-white hover:bg-[#00ff22] border-[1px] hover:shadow-[#00ff22] duration-600'>
                                        <IoLogoGithub
                                            fontSize={35} />
                                    </div>
                                </Link>
                            </div>
                        </div>
                        <img src={My_Img} alt="My Image" loading='eager' fetchPriority='high' className='Home_Img shadow-[10px_10px_10px,-0px_-0px_0px] shadow-[#000000] w-[40%] lg:w-[35%] md:[w-] rounded-[20px]' />
                    </div>
                </div>
                <button onClick={scrollToTopBtn} id="scrollToTopBtn" title="Go to top" style={{ display: 'none' }} className='animate-bounce'>
                    <FaArrowUp />
                </button>
                <About />
                <Skills />
                <Work />
                <Projects />
                <Contact />
                <Footer />
            </div>
        </>
    )
}

export { Home };
