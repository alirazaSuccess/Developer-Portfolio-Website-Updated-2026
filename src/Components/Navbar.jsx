/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
// import Logo from "../assets/Images/AR_LOGO.png";
import { IoMoon } from "react-icons/io5";
import { CiSun } from "react-icons/ci";
import "../App.css";
import { useState } from "react";
import { RxCross2 } from "react-icons/rx";

export const Navbar = ({ scrollToSection, theme, toggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = () => setMobileOpen((prev) => !prev);

  const menuItems = ["home", "about", "skills", "work", "project", "contact"];

  return (
    <nav className="shadow-lg transition-all duration-500 bg-white nav-main">
      <div className="w-full">
        <div className="mx-0 md:mx-10 p-2 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            {/* <img src={Logo} alt="Logo" className="w-24 h-16 cursor-pointer" /> */}
            <span className="text-[#14FF6aE8] text-[22px] font-semibold cursor-pointer">
              ALIRAZA AHMED
            </span>
          </div>
          {/* Desktop + Mobile Buttons */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border cursor-pointer border-gray-400 dark:border-white theme-mob-btn"
            >
              {theme === "dark" ? (
                <CiSun size={18} className="text-white" />
              ) : (
                <IoMoon size={18} className="text-gray-700" />
              )}
            </button>
            {/* Mobile Button */}
            <button
              className="lg:hidden hover:text-[#14FF6aE8] text-gray-600 dark:text-white"
              onClick={toggleMobile}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-6 ml-6">
              {menuItems.map((item) => (
                <Link
                  key={item}
                  to={`#${item}`}
                  onClick={() => scrollToSection(item)}
                  className="text-sm transition duration-300 hover:text-[#14FF6aE8] text-gray-600 dark:text-white"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Link>
              ))}

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full border cursor-pointer border-gray-400 dark:border-white"
              >
                {theme === "dark" ? (
                  <CiSun size={18} className="text-white" />
                ) : (
                  <IoMoon size={18} className="text-gray-700" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Sliding */}
        <div
          className={`fixed top-0 left-0 h-full w-[300px] sm:w-[400px] bg-[#000000d0] p-5 flex flex-col space-y-8 transform transition-transform duration-500 z-50 lg:hidden
            ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex justify-end">
            <button
              className="text-white h-14 w-[50px] text-2xl"
              onClick={toggleMobile}
            >
              <RxCross2 />
            </button>
          </div>

          {menuItems.map((item) => (
            <Link
              key={item}
              to={`#${item}`}
              onClick={() => {
                scrollToSection(item);
                setMobileOpen(false);
              }}
              className="no-underline text-md text-white hover:text-[#14FF6aE8] transition duration-300"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </div>

        {/* Overlay */}
        {mobileOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={toggleMobile}
          ></div>
        )}
      </div>
    </nav>
  );
};