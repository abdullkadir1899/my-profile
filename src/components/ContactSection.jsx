import React from "react";

const ContactSection = () => {
  return (
    <section className="relative w-full overflow-hidden py-20 bg-gradient-to-r from-[#5b21b6] via-[#6d28d9] to-[#7e22ce] text-white">
      {/* Background Wave (top and bottom blend) */}
      <div className="absolute inset-0">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="rgba(255,255,255,0.05)"
            d="M0,160 C480,320 960,0 1440,160 L1440,320 L0,320 Z"
          ></path>
        </svg>
      </div>

      {/* Content wrapper */}
      <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-12">
        {/* Left text section */}
        <div className="md:w-1/2 mb-12 md:mb-0 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Let’s talk</h2>
          <p className="text-purple-100 text-sm md:text-base leading-relaxed max-w-sm mx-auto md:mx-0">
            your Email and your message typing the input box and massage me
          </p>
        </div>

        {/* Right form bubble */}
        <div className="relative md:w-1/2 flex justify-center items-center">
          {/* Outer glow bubble */}
          <div className="absolute w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 blur-2xl opacity-80 animate-pulse"></div>

          {/* Form container */}
          <div className="relative bg-white text-gray-800 rounded-full w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] shadow-2xl flex flex-col justify-center items-center p-6 sm:p-8">
            <form className="flex flex-col space-y-4 w-full">
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-slate-700 mb-1"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-slate-700 mb-1"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  rows="2"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
                  placeholder="Write something..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="self-start bg-gradient-to-r from-purple-700 to-indigo-700 text-white font-semibold px-4 py-2 rounded-md shadow-[0_4px_15px_-4px_rgba(128,0,255,0.65)] hover:shadow-[0_4px_25px_-4px_rgba(128,0,255,0.85)] transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
