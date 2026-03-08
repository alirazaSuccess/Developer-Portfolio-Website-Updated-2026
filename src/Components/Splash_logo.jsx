import Spalshlogo from "../assets/Images/AA_Logo.png";

const Splash_logo = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center animate-bgFade z-10 [perspective:1000px]">
      
      <img
        src={Spalshlogo}
        alt="Logo"
        className="w-100 animate-logoSpin"
      />

    </div>
  );
};

export default Splash_logo;