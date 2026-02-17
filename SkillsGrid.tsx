import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className={`min-h-[90vh] flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-32 pb-12 transition-all duration-1000 ${revealed ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-[1600px] w-full mx-auto relative">
        
        {/* Subtle Background Metadata - The "System" feeling */}
        <div className="absolute top-0 left-0 w-full flex justify-between items-start pointer-events-none opacity-20">
          <div className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase vertical-text transform -rotate-180 h-32 flex items-center">
            Charvi_Ahuja_Design_Systems
          </div>
          <div className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase">
            Charvi Ahuja_Ref // 2026.V4
          </div>
        </div>

        {/* The Main Typographic Sculpture */}
        <div className="relative flex flex-col select-none py-20">
          
          {/* LINE 1: PRECISION */}
          <div className="flex justify-start overflow-hidden">
            <h1 
              className={`text-[15vw] md:text-[13vw] font-sans font-black leading-[0.75] tracking-[-0.08em] uppercase transition-all duration-1000 delay-300 ${revealed ? 'translate-y-0' : 'translate-y-full'}`}
              style={{ fontStretch: '75%' }}
            >
              Precision
            </h1>
          </div>

          {/* LINE 2: MEETS (Connector) */}
          <div className="flex justify-start md:justify-center -mt-[2vw] md:-mt-[4vw] z-10">
            <div className="flex items-center gap-8 md:gap-16">
              <div className={`h-[1px] bg-primary transition-all duration-1000 delay-700 ${revealed ? 'w-16 md:w-32' : 'w-0'}`}></div>
              <span 
                className={`font-display italic font-light text-primary lowercase tracking-[0.3em] text-[11vw] md:text-[8vw] leading-none transition-all duration-1000 delay-500 ${revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
              >
                meets
              </span>
              <div className={`h-[1px] bg-primary transition-all duration-1000 delay-700 ${revealed ? 'w-16 md:w-32' : 'w-0'}`}></div>
            </div>
          </div>

          {/* LINE 3: PLAY. */}
          <div className="flex justify-end -mt-[5vw] md:-mt-[8vw] lg:-mt-[10vw] overflow-hidden">
            <h1 
              className={`text-[24vw] md:text-[20vw] font-sans font-black leading-[0.8] tracking-[-0.08em] uppercase text-accent transition-all duration-1000 delay-700 hover:text-primary ${revealed ? 'translate-y-0' : 'translate-y-full'}`}
            >
              Play<span className="text-primary">.</span>
            </h1>
          </div>
        </div>

        {/* Hero Footer: Context & Interaction */}
        <div className="grid grid-cols-12 gap-6 mt-12 items-end">
          <div className="col-span-12 md:col-span-6 lg:col-span-4">
            <div className={`space-y-6 border-l-2 border-primary pl-8 py-2 transition-all duration-1000 delay-1000 ${revealed ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <p className="text-xl md:text-2xl font-medium leading-[1.2] tracking-tight text-ink/70 dark:text-paper/70">
                A multidisciplinary designer crafting <span className="text-ink dark:text-paper font-bold">visual logic</span> and <span className="text-primary italic font-display">kinetic</span> brand systems.
              </p>
              <div className="flex gap-4 items-center">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-[10px] font-black tracking-widest uppercase opacity-40">Available for projects 2026</span>
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-start-10 lg:col-span-3 flex justify-end">
            <button 
              onClick={scrollToWork}
              className={`group hover-trigger flex items-center gap-6 transition-all duration-1000 delay-[1200ms] ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="text-right">
                <div className="text-[10px] font-black tracking-[0.3em] uppercase group-hover:text-primary transition-colors">Scroll to View</div>
                <div className="text-[8px] font-mono opacity-20 uppercase">Catalogue_001</div>
              </div>
              <div className="w-16 h-16 rounded-full border border-ink/10 dark:border-paper/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-500 overflow-hidden relative">
                <span className="text-xl group-hover:text-paper transition-transform duration-500 group-hover:translate-y-1">↓</span>
                <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500 -z-10"></div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;