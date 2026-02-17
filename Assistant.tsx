import React, { useState } from 'react';
import { Project } from '../types';

export const projects: Project[] = [
  {
    id: "loom-study",
    index: "01",
    title: "The Loom Study",
    category: "Typography",
    description: "A rhythmic exploration of hand-loom geometry translated into a generative identity system.",
    longDescription: "The Loom Study is an experimental typographic project that bridges the gap between traditional textile weaving and modern generative design. By analyzing the mathematical patterns found in traditional Indian looms, we developed a variable typeface that shifts its weight and width based on grid-based 'weaving' parameters.",
    image: "https://i.ibb.co/bgx89BHP/spider-typo-3-final.png",
    color: "#FF3E00",
    process: [
      { image: "https://i.ibb.co/bgx89BHP/spider-typo-3-final.png", caption: "Deconstruction of the modular geometric system." },
      { image: "https://i.ibb.co/nq2hYK0b/spider-typo-1-1.png", caption: "Grid systems derived from loom mechanics." },
      { image: "https://i.ibb.co/jvBNrrrS/o1.jpg", caption: "Testing variable font interpolation." }
    ]
  },
  {
    id: "void-identity",
    index: "02",
    title: "Void Identity",
    category: "Motion",
    description: "Visualizing silence through subtractive design and weightless motion principles.",
    longDescription: "Void is a conceptual brand identity for a contemporary art space focused on minimalism. The design language uses negative space as a primary communicative tool. The motion design focuses on 'weightless' transitions, where elements emerge from nothingness and dissolve back into the canvas.",
    image: "https://i.ibb.co/pjMYbwqw/image-1-2.jpg",
    color: "#D4E157",
    process: [
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Organic texture mapping and silhouette study." },
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Kinetic behavior based on natural forms." }
    ]
  },
  {
    id: "system-24",
    index: "03",
    title: "System 24",
    category: "UX/UI",
    description: "A high-precision interface designed for complex creative workflows and technical mastery.",
    longDescription: "System 24 is a comprehensive design system for a high-performance creative tool. It emphasizes clarity, density, and modularity. Every pixel was scrutinized to ensure that the interface supports, rather than distracts from, the creative process of the user.",
    image: "https://i.ibb.co/bgpXXMyt/image1-3.jpg",
    color: "#121212",
    process: [
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Information architecture mapping." },
      { image: "https://i.ibb.co/fGLHjtjQ/leaf.jpg", caption: "Component library and state management." }
    ]
  },
  {
    id: "eco-pack",
    index: "04",
    title: "Eco Pack",
    category: "Packaging",
    description: "Sustainable packaging architecture using modular bio-composites.",
    longDescription: "Eco Pack challenges the industry standard of disposable packaging. By utilizing mushroom-based bio-materials, we created a modular system that can be reused or safely composted. The graphic design uses soy-based inks and minimal surface coverage to ensure maximum recyclability.",
    image: "https://i.ibb.co/Gfg7TRGK/image1-4.jpg",
    color: "#D4E157",
    process: [
      { image: "https://i.ibb.co/MdQzcb0/Screenshot-2025-11-27-150022.png", caption: "Sustainable structural mapping and prototype analysis." }
    ]
  }
];

const categories = ['All', 'Typography', 'Branding', 'Motion', 'UX/UI', 'Packaging'];

interface ProjectSectionProps {
  onProjectClick: (id: string) => void;
}

const ProjectSection: React.FC<ProjectSectionProps> = ({ onProjectClick }) => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="work" className="py-64 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1600px] mx-auto">
        
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="flex items-baseline gap-12">
            <h2 className="text-[12px] font-black tracking-[0.8em] uppercase text-primary">Selected_Works</h2>
            <div className="hidden md:block w-32 h-[1px] bg-primary/10"></div>
          </div>
          
          <div className="flex flex-wrap gap-4 font-black text-[9px] tracking-widest uppercase">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 border-2 transition-all duration-500 hover-trigger ${filter === cat ? 'bg-primary border-primary text-paper' : 'border-ink/10 dark:border-paper/10 opacity-40 hover:opacity-100 hover:border-primary'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-[20vh]">
          {filteredProjects.map((proj, idx) => (
            <div 
              key={proj.id} 
              className={`group hover-trigger grid lg:grid-cols-12 gap-12 items-center cursor-none`}
              onClick={() => onProjectClick(proj.id)}
            >
              <div className={`lg:col-span-8 ${idx % 2 !== 0 ? 'lg:order-last' : ''}`}>
                <div className="relative offset-border">
                  <div className="overflow-hidden aspect-[16/9] bg-ink/5 dark:bg-paper/5">
                    <img 
                      src={proj.image} 
                      alt={proj.title} 
                      className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-primary mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                  <span className="absolute -top-10 -left-10 text-[6vw] font-sans font-black text-primary/10 select-none group-hover:text-primary transition-colors">{proj.index}</span>
                </div>
              </div>
              
              <div className="lg:col-span-4 space-y-8">
                <div className="space-y-2">
                  <div className="text-[10px] font-black tracking-[0.3em] uppercase text-primary">
                    {proj.category}
                  </div>
                  <h3 className="text-6xl font-sans font-extrabold tracking-tighter uppercase leading-none group-hover:text-primary transition-colors">
                    {proj.title}
                  </h3>
                </div>
                <p className="text-lg font-medium opacity-60 leading-snug">
                  {proj.description}
                </p>
                <div className="flex items-center gap-4 text-[10px] font-black tracking-widest uppercase border-b-2 border-accent pb-2 group-hover:border-primary transition-all inline-block">
                  view <span className="text-primary">→</span>
                </div>
              </div>
            </div>
          ))}
          {filteredProjects.length === 0 && (
            <div className="py-24 text-center">
              <span className="text-[10px] font-black tracking-widest uppercase opacity-20">Archive_Not_Found_In_Category</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;