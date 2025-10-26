import React, { useState } from "react";
import { GiNinjaHeroicStance } from "react-icons/gi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:py-4">
        {/* Left: Logo / Icon */}
        <div className="text-purple-700 font-bold text-2xl">
            <GiNinjaHeroicStance size={50}/>
        </div>

        {/* Right: Menu Links (Desktop) */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-slate-700 hover:text-purple-700">
            Articles
          </a>
          <a href="#" className="text-slate-700 hover:text-purple-700">
            Web
          </a>
          <button
            className="
              bg-white 
              shadow-[0_4px_30px_-10px_rgba(128,0,255,0.65)] 
              rounded-md 
              px-4 py-2 
              font-bold 
              text-slate-900 
              transition-shadow 
              duration-200
              hover:shadow-[0_4px_35px_-8px_rgba(128,0,255,0.8)]
            "
          >
            Home
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-slate-700 focus:outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 5.75h16.5M3.75 12h16.5M3.75 18.25h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col space-y-2 px-4 pb-4">
          <a href="#" className="text-slate-700 hover:text-purple-700">
            Articles
          </a>
          <a href="#" className="text-slate-700 hover:text-purple-700">
            web
          </a>
          <button
            className="
              bg-white 
              shadow-[0_4px_30px_-10px_rgba(128,0,255,0.65)] 
              rounded-md 
              px-4 py-2 
              font-bold 
              text-slate-900 
              transition-shadow 
              duration-200
              hover:shadow-[0_4px_35px_-8px_rgba(128,0,255,0.8)]
            "
          >
            Home
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
