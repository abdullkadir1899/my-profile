import React from 'react';
import { FaFacebook } from 'react-icons/fa';


const DummyIcon = ({ className = "h-6 w-6" }) => (

  <svg 
    className={className} 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75L13.5 10.5m0 0L21 3m-8.25 7.5l-7.5 7.5" />
  </svg>
);


const socialLinks = [
  { name: 'LinkedIn', url: '#' },
  { name: 'Twitter', url: '#' },
  { name: 'GitHub', url: '#' },
  { name: 'fesbook', url: '#' },
];

const SimpleFooter = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white py-12 md:py-16 border-t border-gray-100">
      <div className="container mx-auto px-4">

        <div className="flex justify-center space-x-2 mb-4">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            
              className="text-gray-400 hover:text-gray-600 transition duration-150 p-2"
              aria-label={link.name}
            >
              <FaFacebook />
            </a>
          ))}
        </div>


        <div className="text-center">

          <p className="text-sm text-gray-400">
            © {currentYear} arman.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SimpleFooter;