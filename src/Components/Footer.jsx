import { FaLinkedinIn, FaFacebookF, FaGithub, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import '../App.css'

export const Footer = ({ scrollToSection }) => {
  return (
    <footer className="w-full text-white footer-main">
      <div className="mx-[20px] lg:py-12 pt-5 lg:px-10 px-2 lg:grid lg:grid-cols-4 md:grid md:grid-cols-2 grid grid-cols-1">
        <div>
          <ul className="footer space-y-2">
            <h6 className="text-gray-400 mb-2">Services</h6>
            <li>Web Development</li>
            <li>Mobile App Development</li>
            <li>Shopify & E-commerce</li>
            <li>Frontend UI/UX Design</li>
            <li>API Integration</li>
          </ul>
        </div>
        <div>
          <ul className="footer space-y-2">
            <h6 className="text-gray-400 mb-2">About</h6>
            <li>
              <Link to={"#about"} onClick={() => scrollToSection("about")}>
                About Me
              </Link>
            </li>
            <li>
              <Link to={"#contact"}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <ul className="footer space-y-2">
            <h6 className="text-gray-400 mb-2">Policies</h6>
            <li>Terms</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <ul className="footer space-y-2">
            <h6 className="text-gray-400 mb-2">Get In Touch</h6>
            <li>+923233209357</li>
            <li>alirazamahar304@gmail.com</li>
            <div className="flex flex-wrap mt-2">
              <Link
                to={"https://web.facebook.com/profile.php?id=100079454942001"}
                target="_blank"
                className="w-6 h-6 p-1 text-sm text-[#fff] transition-all duration-500 hover:scale-125 rounded-full hover:text-[#14FF6aE8]"
              >
                <FaFacebookF />
              </Link>
              <Link
                to={"https://github.com/alirazaSuccess"}
                target="_blank"
                className="w-8 h-8 p-1 text-sm text-[#fff] transition-all duration-500 hover:scale-125 rounded-full hover:text-[#14FF6aE8]"
              >
                <FaGithub />
              </Link>
              <Link
                to={"https://www.linkedin.com/in/aliraza-ahmed-677396323/"}
                target="_blank"
                className="w-8 h-8 p-1 text-sm text-[#fff] transition-all duration-500 hover:scale-125 rounded-full hover:text-[#14FF6aE8]"
              >
                <FaLinkedinIn />
              </Link>
              <Link
                to={"https://wa.me/923233209357"}
                target="_blank"
                className="w-8 h-8 p-1 text-sm text-[#fff] transition-all duration-500 hover:scale-125 rounded-full hover:text-[#14FF6aE8]"
              >
                <FaWhatsapp />
              </Link>
            </div>
          </ul>
        </div>
      </div>
      <div className="p-2 text-xs text-gray-500 border-t border-gray-700">
        &copy; 2023 Aliraza | All rights reserved | Built with using React.js & Tailwind CSS
      </div>
    </footer>
  );
};
