import React from 'react';
import As7 from '../assets/as-7.jpg'
import As8 from '../assets/as-8.jpg'
import As9 from '../assets/as-9.jpg'

const projects = [
  {
    id: 1,
    image: As7, 
    category: 'Development',
    title: 'ph Assignment-7',
    link: 'https://sunny-halva-79b3d8.netlify.app/', 
  },
  {
    id: 2,
    image: As8, 
    category: 'Design & Development',
    title: 'ph assignment-8',
    link: 'https://herroapps.pages.dev/',
  },
  {
    id: 3,
    image: As9, 
    category: 'Development',
    title: 'Assignment-9',
    link: 'https://assignement-9-dd292.web.app/',
  },
];

const WorkSamples = () => {
  return (
    <section id="work" className="py-20 bg-white relative"> 

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
            My web
          </h2>
          <p className="text-gray-600 text-lg">
            my web site
          </p>
        </div>

        {/* Card Grid (Responsive) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {projects.map((project) => (
            <a 
              key={project.id} 
              href={project.link} 

              className="group block w-full max-w-sm relative card-hover-effect"
            >
              

              <div className="inner-card-wrapper relative z-10">
                <div className="inner-card">
                  

                  <div className="w-full aspect-[4/3]"> 
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-t-lg"
                    />
                  </div>
                  

                  <div className="p-5 bg-white">
                    <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-bold text-gray-800">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSamples;