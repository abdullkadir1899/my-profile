import React from "react";
import Arman from '../assets/mahabub.png'

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-16 px-4 bg-white border-b border-gray-200">
      
      <img
        src={Arman} 
        alt="Profile"
        className="w-40 h-40 rounded-full object-cover mb-6 shadow-[0_0_20px_-5px_rgba(128,0,255,0.35)]"
      />

      
      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2">
        Hi, I’m arman,
      </h1>

      <p className="max-w-md text-slate-600 mb-6 text-sm md:text-base">
        Hi aim Arman and my frend mhabub
      </p>

      
      <div className="flex flex-wrap justify-center gap-4">
        <button
          className="
            bg-gradient-to-r from-purple-600 to-indigo-600 
            text-white 
            font-semibold 
            px-5 py-2.5 
            rounded-md 
            shadow-[0_4px_20px_-8px_rgba(128,0,255,0.65)] 
            transition 
            duration-200 
            hover:shadow-[0_4px_30px_-5px_rgba(128,0,255,0.75)]
          "
        >
          Web
        </button>

        <button
          className="
            bg-white 
            border border-gray-200 
            text-slate-800 
            font-semibold 
            px-5 py-2.5 
            rounded-md 
            shadow-[0_4px_20px_-8px_rgba(128,0,255,0.15)] 
            transition 
            duration-200 
            hover:shadow-[0_4px_25px_-5px_rgba(128,0,255,0.3)]
          "
        >
          My Blog
        </button>
      </div>



    </section>
  );
};

export default Hero;
